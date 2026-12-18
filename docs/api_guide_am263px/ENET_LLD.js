var ENET_LLD =
[
    [ "Enet LLD Introduction", "enetlld_top.html", [
      [ "Introduction", "enetlld_top.html#enetlld_intro", null ],
      [ "Application Programming Interface", "enetlld_top.html#enetlld_api_overview", [
        [ "Control path API", "enetlld_top.html#autotoc_md1451", null ],
        [ "Data path (DMA) API", "enetlld_top.html#autotoc_md1452", null ],
        [ "Life cycle of an Enet LLD based application", "enetlld_top.html#autotoc_md1453", null ]
      ] ],
      [ "Enet Peripherals", "enetlld_top.html#enetlld_enetpers", [
        [ "CPSW Peripheral", "enetlld_top.html#enetper_cpsw", null ]
      ] ],
      [ "Document Revision History", "enetlld_top.html#enetlld_hist", null ]
    ] ],
    [ "Enet LLD IOCTL interface", "enet_ioctl_interface.html", [
      [ "Introduction", "enet_ioctl_interface.html#enet_ioctl_intro", [
        [ "Using the IOCTL interface", "enet_ioctl_interface.html#using_enet_ioctl", null ],
        [ "Synchronous and Asynchronous IOCTLs", "enet_ioctl_interface.html#enet_async_ioctl", null ]
      ] ]
    ] ],
    [ "Ethernet PHY Link Configuration", "enetphy_link_config_top.html", [
      [ "Link Configuration Guidelines", "enetphy_link_config_top.html#enetphy_link_config_guidelines", [
        [ "Manual Mode", "enetphy_link_config_top.html#enetphy_link_manual", [
          [ "Half-Duplex Mode", "enetphy_link_config_top.html#enetphy_link_manual_half_duplex", null ],
          [ "Full-Duplex Mode", "enetphy_link_config_top.html#enetphy_link_manual_full_duplex", null ]
        ] ],
        [ "Auto-Negotiation Mode", "enetphy_link_config_top.html#enetphy_link_autoneg", null ],
        [ "Strapping", "enetphy_link_config_top.html#enetphy_link_strapping", null ]
      ] ]
    ] ],
    [ "Ethernet PHY Integration Guide", "phy_integration_guide_top.html", "phy_integration_guide_top" ],
    [ "MAC2MAC support", "enet_mac2mac_top.html", [
      [ "Introduction", "enet_mac2mac_top.html#mac2mac_intro", null ],
      [ "Enable MAC2MAC through Sysconfig", "enet_mac2mac_top.html#mac2mac_syscfg_support", null ]
    ] ],
    [ "Enet Integration Guide", "enet_integration_guide_top.html", [
      [ "Introduction", "enet_integration_guide_top.html#cpsw_integration_guide_intro", null ],
      [ "Getting Familiar with Enet LLD APIs", "enet_integration_guide_top.html#GettingFamiliarWithAPIs", [
        [ "IOCTL Interface", "enet_integration_guide_top.html#IOCTL_description", null ]
      ] ],
      [ "Integrating Enet LLD into User's Application", "enet_integration_guide_top.html#enet_integration_in_app", [
        [ "Init Sequence", "enet_integration_guide_top.html#enet_init_sequence", null ],
        [ "Peripheral Open Sequence", "enet_integration_guide_top.html#enet_open_sequence", null ],
        [ "Port Open Sequence", "enet_integration_guide_top.html#enet_openport_sequence", [
          [ "MAC-PHY link", "enet_integration_guide_top.html#autotoc_md1454", null ],
          [ "MAC-to-MAC link", "enet_integration_guide_top.html#autotoc_md1455", null ]
        ] ],
        [ "Packet Send/Receive Sequence", "enet_integration_guide_top.html#enet_pktrxtx_sequence", null ],
        [ "IOCTL Sequence", "enet_integration_guide_top.html#enet_ioctl_sequence", null ],
        [ "Port Close Sequence", "enet_integration_guide_top.html#enet_closeport_sequence", null ],
        [ "Peripheral Close Sequence", "enet_integration_guide_top.html#enet_close_sequence", null ],
        [ "Deinit Sequence", "enet_integration_guide_top.html#enet_deinit_sequence", null ],
        [ "Peripheral-specific", "enet_integration_guide_top.html#enetper_specific_handling", null ]
      ] ]
    ] ],
    [ "MDIO Manual Mode Enablement", "enetmdio_manualmode.html", [
      [ "Workaround for details errata i2329-MDIO interface corruption and its impact:", "enetmdio_manualmode.html#autotoc_md1457", null ],
      [ "Limitations", "enetmdio_manualmode.html#autotoc_md1458", null ],
      [ "Not supported MDIO IOCTL APIs in MDIO Manual mode", "enetmdio_manualmode.html#autotoc_md1459", null ]
    ] ],
    [ "MDIO PHY Register Access - Clause45 Support", "enet_mdio_clause45_support.html", [
      [ "Overview", "enet_mdio_clause45_support.html#autotoc_md1460", null ],
      [ "Background", "enet_mdio_clause45_support.html#autotoc_md1461", [
        [ "Clause 22 v/s Clause 45", "enet_mdio_clause45_support.html#autotoc_md1462", null ],
        [ "MMD (Management/MDIO Manageable Device) : Required for Clause45 support", "enet_mdio_clause45_support.html#autotoc_md1463", null ]
      ] ],
      [ "Implementation Requirements", "enet_mdio_clause45_support.html#autotoc_md1464", null ],
      [ "Implementation Steps", "enet_mdio_clause45_support.html#autotoc_md1465", [
        [ "Step-1: Modify PHY Driver code with the MMD register as an input argument", "enet_mdio_clause45_support.html#autotoc_md1466", null ],
        [ "Step-2: Update EnetPhy Configuration", "enet_mdio_clause45_support.html#autotoc_md1467", null ],
        [ "Step-3: Common PHY registers access, such as PHY alive, PHY link status, etc uses Clause 22 in order to suport backward compatibility. Replace them with Clause 45 support", "enet_mdio_clause45_support.html#autotoc_md1468", null ]
      ] ],
      [ "Detailed API Reference", "enet_mdio_clause45_support.html#autotoc_md1469", [
        [ "Clause 45 Read Operation", "enet_mdio_clause45_support.html#autotoc_md1470", null ],
        [ "Clause 45 Write Operation", "enet_mdio_clause45_support.html#autotoc_md1471", null ],
        [ "Clause 45 Read-Modify-Write Operation", "enet_mdio_clause45_support.html#autotoc_md1472", null ]
      ] ],
      [ "Key Parameters Explained", "enet_mdio_clause45_support.html#autotoc_md1473", null ],
      [ "Current Limitations", "enet_mdio_clause45_support.html#autotoc_md1474", null ],
      [ "Summary", "enet_mdio_clause45_support.html#autotoc_md1475", null ],
      [ "Limitations", "enet_mdio_clause45_support.html#autotoc_md1476", null ]
    ] ],
    [ "Version Updates from earlier SDKs to Latest", "enet_mcupsdk_10_00_update.html", [
      [ "While upgrading from 11.01 or earlier to latest SDK", "enet_mcupsdk_10_00_update.html#autotoc_md1477", [
        [ "Change Set", "enet_mcupsdk_10_00_update.html#autotoc_md1478", [
          [ "Change-1 Description", "enet_mcupsdk_10_00_update.html#autotoc_md1479", null ],
          [ "Change-1 Impact", "enet_mcupsdk_10_00_update.html#autotoc_md1480", null ],
          [ "Change-2 Description", "enet_mcupsdk_10_00_update.html#autotoc_md1481", null ],
          [ "Change-2 Impact", "enet_mcupsdk_10_00_update.html#autotoc_md1482", null ]
        ] ]
      ] ],
      [ "While upgrading from 11.00 SDK to 11.01 SDK", "enet_mcupsdk_10_00_update.html#autotoc_md1483", [
        [ "Change Set", "enet_mcupsdk_10_00_update.html#autotoc_md1484", [
          [ "Change-1 Description", "enet_mcupsdk_10_00_update.html#autotoc_md1485", null ]
        ] ]
      ] ],
      [ "While upgrading from 10.00 SDK", "enet_mcupsdk_10_00_update.html#autotoc_md1486", [
        [ "Change Set", "enet_mcupsdk_10_00_update.html#autotoc_md1487", [
          [ "Change-1 Description", "enet_mcupsdk_10_00_update.html#autotoc_md1488", null ],
          [ "Change-1 Impact", "enet_mcupsdk_10_00_update.html#autotoc_md1489", null ],
          [ "Change-1 Solution", "enet_mcupsdk_10_00_update.html#autotoc_md1490", null ],
          [ "Change-2 Description", "enet_mcupsdk_10_00_update.html#autotoc_md1491", null ],
          [ "Change-2 Impact", "enet_mcupsdk_10_00_update.html#autotoc_md1492", null ],
          [ "Change-2 Solution", "enet_mcupsdk_10_00_update.html#autotoc_md1493", null ]
        ] ]
      ] ],
      [ "While upgrading from 09.02 SDK or earlier", "enet_mcupsdk_10_00_update.html#autotoc_md1494", [
        [ "Change-1 Description", "enet_mcupsdk_10_00_update.html#autotoc_md1495", null ],
        [ "Change-1 Impact", "enet_mcupsdk_10_00_update.html#autotoc_md1496", null ],
        [ "Change-1 Solution", "enet_mcupsdk_10_00_update.html#autotoc_md1497", [
          [ "Option 1:", "enet_mcupsdk_10_00_update.html#autotoc_md1498", null ],
          [ "Option 2:", "enet_mcupsdk_10_00_update.html#autotoc_md1499", null ]
        ] ],
        [ "Change-2 Description", "enet_mcupsdk_10_00_update.html#autotoc_md1500", null ],
        [ "Change-2 Impact", "enet_mcupsdk_10_00_update.html#autotoc_md1501", null ],
        [ "Change-2 Solution", "enet_mcupsdk_10_00_update.html#autotoc_md1502", null ]
      ] ]
    ] ],
    [ "Ethernet Performance on AM263Px", "enetlld_performance.html", [
      [ "Introduction", "enetlld_performance.html#autotoc_md1513", null ],
      [ "Setup Details", "enetlld_performance.html#autotoc_md1514", null ],
      [ "Library Memory Footprint - Cpsw, Lwip, Gptp", "enetlld_performance.html#autotoc_md1515", [
        [ "Library Sizes - Per usecase (Without LTO)", "enetlld_performance.html#autotoc_md1516", null ]
      ] ],
      [ "Layer 2 Performance", "enetlld_performance.html#autotoc_md1517", [
        [ "Configuration Details", "enetlld_performance.html#autotoc_md1518", null ],
        [ "Layer 2 Latency", "enetlld_performance.html#autotoc_md1519", null ],
        [ "Layer 2 Throughput", "enetlld_performance.html#autotoc_md1520", null ],
        [ "Forwarding Latency", "enetlld_performance.html#autotoc_md1521", null ]
      ] ],
      [ "gPTP Performance", "enetlld_performance.html#autotoc_md1522", null ],
      [ "TCP/IP Performance", "enetlld_performance.html#autotoc_md1523", [
        [ "Configuration Details", "enetlld_performance.html#autotoc_md1524", [
          [ "TCP Throughput", "enetlld_performance.html#autotoc_md1525", null ],
          [ "UDP Throughput", "enetlld_performance.html#autotoc_md1526", null ]
        ] ]
      ] ],
      [ "XIP Performance", "enetlld_performance.html#networking_xip_performance", null ],
      [ "Ether-Ring Performance", "enetlld_performance.html#autotoc_md1527", null ],
      [ "Ether-Ring Round Trip Latency with CAN(Vehicle) traffic", "enetlld_performance.html#autotoc_md1528", null ],
      [ "See Also", "enetlld_performance.html#autotoc_md1529", null ]
    ] ],
    [ "Enet EST/TAS Support", "enet_tas_top.html", [
      [ "Introduction", "enet_tas_top.html#enet_est_intro", [
        [ "IEEE 802.1Qbv EST/TAS", "enet_tas_top.html#enet_est_intro_est_tas", null ],
        [ "Guard band", "enet_tas_top.html#enet_est_intro_guard_band", null ]
      ] ],
      [ "Enet LLD API", "enet_tas_top.html#enet_est_api", null ],
      [ "CPSW Support", "enet_tas_top.html#enet_est_cpsw", [
        [ "CPSW EST Driver Implementation", "enet_tas_top.html#enet_est_cpsw_driver", null ],
        [ "Programing Guidelines and Limitations", "enet_tas_top.html#enet_est_cpsw_guidelines", [
          [ "Administrative base time", "enet_tas_top.html#enet_est_cpsw_guidelines_admin_basetime", null ],
          [ "Gate control list", "enet_tas_top.html#enet_est_cpsw_guidelines_gate_control_list", null ],
          [ "Guard band", "enet_tas_top.html#enet_est_cpsw_guidelines_guard_band", null ],
          [ "Link-down event", "enet_tas_top.html#enet_est_cpsw_guidelines_link_down", null ],
          [ "Limitations", "enet_tas_top.html#enet_est_cpsw_limitations", null ]
        ] ],
        [ "Debugging and Troubleshooting", "enet_tas_top.html#enet_est_cpsw_debugging", [
          [ "EST Timestamping", "enet_tas_top.html#enet_est_cpsw_timestamping", null ],
          [ "CCS Debug GEL Files", "enet_tas_top.html#enet_est_cpsw_gels", null ]
        ] ]
      ] ]
    ] ],
    [ "Enet Migration Guide", "enet_migration_guide_top.html", [
      [ "Introduction", "enet_migration_guide_top.html#enet_migration_guide_intro", null ],
      [ "Need for sysconfig", "enet_migration_guide_top.html#NeedForSysconfig", null ],
      [ "Enet Driver Initialization Sequence Change", "enet_migration_guide_top.html#EnetInitSeqChange", null ],
      [ "Enet DMA channel open changes", "enet_migration_guide_top.html#EnetDmaChOpenChange", null ],
      [ "Enet DMA channel override Enable", "enet_migration_guide_top.html#EnetDmaChOverrideChange", null ],
      [ "Runtime Control API (Enet_ioctl) change", "enet_migration_guide_top.html#EnetIoctlChange", null ],
      [ "Packet Transmit/Receive API related changes", "enet_migration_guide_top.html#PacketTxRxChange", null ],
      [ "Custom Board Support", "enet_migration_guide_top.html#CustomBoardSupport", null ],
      [ "External PHY management", "enet_migration_guide_top.html#ExternalPhyManagement", null ],
      [ "Tuning memory usage of enet driver for non-lwip apps", "enet_migration_guide_top.html#MemoryTuningNonLwip", null ],
      [ "Tuning memory usage of enet driver for lwip apps", "enet_migration_guide_top.html#MemoryTuningLwip", null ],
      [ "Compatibilty Breaks During MCU+ SDK Version Update", "enet_migration_guide_top.html#autotoc_md1510", [
        [ "Updating to version 10.00", "enet_migration_guide_top.html#autotoc_md1511", null ]
      ] ]
    ] ],
    [ "Ethernet Add-on Boards", "ETHERNET_ADDON_BOARDS_TOP.html", [
      [ "Introduction", "ETHERNET_ADDON_BOARDS_TOP.html#ethernet_addon_boards_intro", [
        [ "Important Usage Guidelines", "ETHERNET_ADDON_BOARDS_TOP.html#autotoc_md1512", null ]
      ] ]
    ] ],
    [ "Ethernet Packet Pool Allocation Guidelines", "PACKETPOOL_CONFIG_TOP.html", null ],
    [ "Ether-Ring Overview", "ETHERRING_OVERVIEW.html", [
      [ "Software Architecture", "ETHERRING_OVERVIEW.html#autotoc_md1530", null ],
      [ "CAN to Ethernet Traffic Simulation", "ETHERRING_OVERVIEW.html#autotoc_md1531", null ],
      [ "Packet Duplication on Transmission", "ETHERRING_OVERVIEW.html#autotoc_md1532", null ],
      [ "Software Assistance on Transmission side", "ETHERRING_OVERVIEW.html#autotoc_md1533", null ],
      [ "Software Assistance on Reception side", "ETHERRING_OVERVIEW.html#autotoc_md1534", null ],
      [ "Duplicate packet Rejection on Reception side(Duplicate Packet Rejection)", "ETHERRING_OVERVIEW.html#autotoc_md1535", null ]
    ] ],
    [ "Ethernet interface (RGMII / MII) selection", "enet_interface_selection.html", null ]
];