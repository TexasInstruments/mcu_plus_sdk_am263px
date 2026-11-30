/*
 *   Copyright (c) Texas Instruments Incorporated 2022-2026
 *
 *  Redistribution and use in source and binary forms, with or without
 *  modification, are permitted provided that the following conditions
 *  are met:
 *
 *    Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 *
 *    Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the
 *    distribution.
 *
 *    Neither the name of Texas Instruments Incorporated nor the names of
 *    its contributors may be used to endorse or promote products derived
 *    from this software without specific prior written permission.
 *
 *  THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
 *  "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
 *  LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
 *  A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT
 *  OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
 *  SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
 *  LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
 *  DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
 *  THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
 *  (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
 *  OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 *
 */

 /**
 *  \file     ecc_trigger.c
 *
 *  \brief    This file contains functions that provide input event triggers
 *            for the Error Correcting Code (ECC) Module application.
 *
 *  \details  ECC Safety Example module tests
 **/

/* ========================================================================== */
/*                             Include Files                                  */
/* ========================================================================== */
#include <stdint.h>
#include <stdio.h>
#include <sdl/include/sdl_types.h>
#include <sdl/sdl_ecc.h>
#include <kernel/dpl/DebugP.h>
#include <kernel/dpl/HwiP.h>
#include <kernel/dpl/CacheP.h>
#include "ecc_main.h"
#include <sdl/dpl/sdl_dpl.h>

#if defined(SOC_AM263X)
#include <sdl/include/am263x/sdlr_soc_ecc_aggr.h>
#endif
#if defined(SOC_AM263PX)
#include <sdl/include/am263px/sdlr_soc_ecc_aggr.h>
#endif
#if defined(SOC_AM261X)
#include <sdl/include/am261x/sdlr_soc_ecc_aggr.h>
#endif

/* ========================================================================== */
/*                                Macros                                      */
/* ========================================================================== */

#if defined(SOC_AM263X) || defined(SOC_AM263PX)
#define SDL_L2OCRAM_BANK0_SIZE                (0x80000U)
#endif

/* ========================================================================== */
/*                            Global Variables                                */
/* ========================================================================== */

volatile uint64_t checked[4], unchecked[4], initData[4];

/* ========================================================================== */
/*                 Internal Function Declarations                             */
/* ========================================================================== */
static int32_t sdlApp_dplInit(void);
static void sram_store_no_ecc(uint32_t bank, volatile uint64_t *p, uint64_t value);
static void sram_store(volatile uint64_t *p, uint64_t value);
static inline void ecc_agg_ctrl_clear(SDL_ecc_aggrRegs *agg, uint32_t ram, uint32_t bits);
static inline void ecc_agg_ctrl_set(SDL_ecc_aggrRegs *agg, uint32_t ram, uint32_t bits);

/* ========================================================================== */
/*                          Function Definitions                              */
/* ========================================================================== */

/*********************************************************************
 * @fn      sdlApp_dplInit
 *
 * @brief   Initialization of DPL
 *
 * @param   None
 *
 * @return  0 : Success; < 0 for failures
 **********************************************************************/
static int32_t sdlApp_dplInit(void)
{
    SDL_ErrType_t ret = SDL_PASS;

    ret = SDL_TEST_dplInit();
    if (ret != SDL_PASS)
    {
        DebugP_log("\r\nError: Init Failed\r\n");
    }

    return ret;
}

static inline void ecc_agg_ctrl_clear(SDL_ecc_aggrRegs *agg,
                                      uint32_t ram, uint32_t bits)
{
    uint32_t ctrl;
    SDL_ecc_aggrReadEccRamCtrlReg((SDL_ecc_aggrRegs *)agg, ram, &ctrl);
    SDL_ecc_aggrWriteEccRamCtrlReg((SDL_ecc_aggrRegs *)agg, ram, (ctrl & ~bits));
    SDL_ecc_aggrReadEccRamCtrlReg((SDL_ecc_aggrRegs *)agg, ram, &ctrl);
}

static inline void ecc_agg_ctrl_set(SDL_ecc_aggrRegs *agg, uint32_t ram,
                                    uint32_t bits)
{
    uint32_t ctrl;
    SDL_ecc_aggrReadEccRamCtrlReg((SDL_ecc_aggrRegs *)agg, ram, &ctrl);
    SDL_ecc_aggrWriteEccRamCtrlReg((SDL_ecc_aggrRegs *)agg, ram, (ctrl | bits));
    SDL_ecc_aggrReadEccRamCtrlReg((SDL_ecc_aggrRegs *)agg, ram, &ctrl);
}

static void sram_store(volatile uint64_t *p, uint64_t value)
{
    __asm__ __volatile__("strd %Q1, %R1, [%0]"
                         :
                         : "r"(p), "r"(value)
                         : "memory");
    /* Clean the cache line */
    CacheP_wb((void *)p, sizeof(*p), CacheP_TYPE_ALL);
    __asm__ __volatile__("dsb" ::: "memory");
}

static void sram_store_no_ecc(uint32_t bank, volatile uint64_t *p, uint64_t value)
{
    uintptr_t lastIntState;
    /* Disable interrupts while ECC is turned off, otherwise other parts of
     * memory can be corrupted when stores to SRAM occur. */
    lastIntState = HwiP_disable();
    ecc_agg_ctrl_clear((SDL_ecc_aggrRegs *)SDL_ECC_AGG_TOP_U_BASE, bank, SDL_ECC_RAM_CTRL_ECC_ENABLE_MASK);

    sram_store(p, value);

    ecc_agg_ctrl_set((SDL_ecc_aggrRegs *)SDL_ECC_AGG_TOP_U_BASE, bank, SDL_ECC_RAM_CTRL_ECC_ENABLE_MASK);
    HwiP_restore(lastIntState);
}

/* ECC Function module test */
int32_t ECC_check_funcTest(void)
{
    int32_t sdlResult = SDL_PASS;

    /* The words must differ for an incorrect burst read to be detectable */
    static volatile uint64_t words[4] __attribute__((aligned(32))) = {
            0,
            1,
            2,
            3,
        };
    for (uint32_t i = 0; i < 4; ++i)
    {
       initData[i] = words[i];
    }
    DebugP_log("\r\n Input Data: %llu, %llu, %llu, %llu \r\n",words[0], words[1], words[2], words[3]);

    const uint32_t bank =
            (uint32_t)(((uintptr_t)words - SDL_L2OCRAM_U_BASE) / SDL_L2OCRAM_BANK0_SIZE);

    /* With default settings (ECC_CHECK=1), corrupt one bit in the cache line.
     * This also cleans and invalidates the cache line, so the subsequent read
     * is a linefill from SRAM with a single-bit ECC error */
    sram_store_no_ecc(bank, &words[0], words[0] ^ (UINT64_C(1) << 8));
    CacheP_inv((void *)words, sizeof(words), CacheP_TYPE_ALL);
    for (uint32_t i = 0; i < 4; ++i)
    {
       checked[i] = words[i];
    }
    DebugP_log("\r\n Data with ECC check Enabled and with Error Corruption: %llu, %llu, %llu, %llu \r\n",checked[0], checked[1], checked[2], checked[3]);

    /* Invalidate the cache line so the incorrect burst read is not persisted to SRAM */
    CacheP_inv((void *)words, sizeof(words), CacheP_TYPE_ALL);
    __asm__ __volatile__("dsb" ::: "memory");

    /* Disable the ECC_CHECK bit */
    ecc_agg_ctrl_clear((SDL_ecc_aggrRegs *)SDL_ECC_AGG_TOP_U_BASE, bank, SDL_ECC_RAM_CTRL_ECC_CHECK_MASK);

    /* Repeat the same corruption of the cache line */
    sram_store_no_ecc(bank, &words[0], words[0] ^ (UINT64_C(1) << 8));
    CacheP_inv((void *)words, sizeof(words), CacheP_TYPE_ALL);
    for (uint32_t i = 0; i < 4; ++i)
    {
       unchecked[i] = words[i];
       if(unchecked[i] != initData[i])
       {
            sdlResult = SDL_EFAIL;
            break;
       }
    }

    DebugP_log("\r\n Data with ECC check Disabled and with Error Corruption: %llu, %llu, %llu, %llu \r\n",unchecked[0], unchecked[1], unchecked[2], unchecked[3]);

    /* Re-enable the default settings */
    ecc_agg_ctrl_set((SDL_ecc_aggrRegs *)SDL_ECC_AGG_TOP_U_BASE, bank, SDL_ECC_RAM_CTRL_ECC_CHECK_MASK);

    if(sdlResult != SDL_PASS)
    {
        DebugP_log("\r\n ECC check Disabled for SRAM example failed");
    }
    else
    {
        DebugP_log("\r\n ECC check Disabled for SRAM example tested successfully");
    }
    return sdlResult;
}

/* Nothing past this point */
