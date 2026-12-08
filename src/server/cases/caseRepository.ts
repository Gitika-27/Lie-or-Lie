import type {
  CaseSummary,
  PublicCase,
  StoredCaseRecord,
} from '../../shared/case';

export const CASE_RECORDS: StoredCaseRecord[] = [
  // =========================================================================
  // CASE 1 (PRIMARY DAILY CASE): THE MIDNIGHT AUCTION
  // =========================================================================
  {
    publicCase: {
      id: 'case-001',
      caseNumber: 1,
      date: '2026-12-08',
      title: 'The Midnight Auction',
      subtitle: 'A $1.4M timepiece vanishes during a 90-second blackout',
      location: 'Meridian Fine Arts Vault, Gallery B',
      victimOrTarget: '17th-Century "Brass Astrolabe" Pocket Watch ($1.4M)',
      incidentSummary:
        'Minutes after the evening gala cleared out, a basement circuit trip plunged Meridian Fine Arts into emergency lighting. During the reboot, the Brass Astrolabe vanished from its alarmed plinth in Gallery B, and the East Corridor fire door was discovered propped open from inside with an exhibition catalog.',
      timeline: [
        {
          id: 't1-1',
          time: '21:48',
          description: 'Lead Conservator Clara Moreau swipes out of the Main Lobby turnstile.',
          source: 'Lobby Access Log',
        },
        {
          id: 't1-2',
          time: '21:55',
          description: 'Night Guard Arthur Vance locks the East Corridor fire door from inside.',
          source: 'Electronic Door Latch',
        },
        {
          id: 't1-3',
          time: '22:08',
          description: 'Basement Breaker B-4 trips for 90 seconds; Gallery B Camera 2 enters a 3-minute reboot.',
          source: 'Facility Power Telemetry',
        },
        {
          id: 't1-4',
          time: '22:15',
          description: 'Vault Plinth #2 registers weight dropping from 420g to 0g.',
          source: 'Plinth Pressure Sensor',
        },
        {
          id: 't1-5',
          time: '22:18',
          description: 'East Corridor fire door crash bar is pushed open from the inside.',
          source: 'Electronic Door Latch',
        },
        {
          id: 't1-6',
          time: '22:22',
          description: 'Second-floor Mezzanine fire alarm pull-station triggers and is reset 40 seconds later.',
          source: 'Fire Panel Log',
        },
      ],
      suspects: [
        {
          id: 'suspect-clara',
          name: 'Clara Moreau',
          role: 'Lead Conservator',
          motive: 'Passed over for Head Curator; handled the watch earlier that evening.',
          alibi: 'Swiped out of the Main Lobby at 21:48 and drove straight home.',
          demeanor: 'Composed, precise with her timestamps.',
        },
        {
          id: 'suspect-julian',
          name: 'Julian Mercer',
          role: 'Auction Donor',
          motive: 'Facing severe debts; insured the watch for $1.8M under a conditional loan agreement.',
          alibi: 'On a live video call from his hotel suite three miles away from 21:50 to 22:35.',
          demeanor: 'Defensive about his finances, insistent on his digital alibi.',
        },
        {
          id: 'suspect-arthur',
          name: 'Arthur Vance',
          role: 'Night Security Guard',
          motive: 'Mounting medical bills; knows every blind spot and fire-door shortcut in the museum.',
          alibi: 'Sat continuously at the Lobby Security Desk from 21:56 until running to the Mezzanine alarm at 22:22.',
          demeanor: 'Sweating slightly, repeatedly adjusting his duty belt radio.',
        },
        {
          id: 'suspect-elena',
          name: 'Elena Rostova',
          role: 'Former Lighting Contractor',
          motive: 'Fired last month over an unpaid invoice; designed the Gallery B breaker layout.',
          alibi: 'Dining with two colleagues at Café Lumière from 21:30 to 22:45.',
          demeanor: 'Sarcastic, annoyed at being dragged into museum politics.',
        },
      ],
      statements: [
        {
          id: 'st1-clara',
          suspectId: 'suspect-clara',
          timestamp: '23:05',
          topic: 'Departure from Gallery B',
          quote:
            'I sealed the plinth at 21:10 and walked out the Main Lobby turnstile at 21:48. I never set foot back inside.',
        },
        {
          id: 'st1-julian',
          suspectId: 'suspect-julian',
          timestamp: '23:12',
          topic: 'Hotel Video Call',
          quote:
            'Check my hotel Wi-Fi and Zoom logs—I was on live video with my Zurich banker from 21:50 until 22:35.',
        },
        {
          id: 'st1-arthur',
          suspectId: 'suspect-arthur',
          timestamp: '23:18',
          topic: 'Lobby Desk Watch',
          quote:
            'I locked the East fire door at 21:55, sat down at the Lobby desk, and never moved an inch until the Mezzanine alarm rang at 22:22.',
        },
        {
          id: 'st1-elena',
          suspectId: 'suspect-elena',
          timestamp: '23:24',
          topic: 'Restaurant Alibi',
          quote:
            'My contractor badge was deactivated weeks ago. Ask the waiter at Café Lumière—we closed our tab at 22:41.',
        },
      ],
      evidence: [
        {
          id: 'ev-001-access',
          title: 'Turnstile & Street Camera Logs',
          category: 'digital',
          summary: 'Main Lobby badge swipes, exterior street CCTV, and East fire-door latch.',
          detail:
            'Main Lobby turnstile logged Clara Moreau swiping out at 21:48:05. Exterior street CCTV shows her entering her silver sedan at 21:49 and driving north at 21:51. The East Corridor fire door had zero exterior pry marks—its crash bar was pushed from the inside at 22:18:40.',
          clueLabel: 'Clara Left at 21:48; Fire Door Pushed From Inside',
          inspectionNote:
            'Clears Clara Moreau completely and confirms the thief was already inside the locked building when the East fire door was propped open at 22:18:40.',
        },
        {
          id: 'ev-001-comms',
          title: 'Guard Radio Bluetooth Beacon Audit',
          category: 'digital',
          summary: 'Automatic 30-second proximity pings from duty belt radios to gallery repeaters.',
          detail:
            'Every security belt radio broadcasts an encrypted Bluetooth heartbeat logged by gallery wall repeaters. Radio #04 (issued solely to Arthur Vance and never reported missing) remained online all night.',
          clueLabel: 'Radio #04 Pinged Gallery B at 22:15 & Mezzanine at 22:21',
          inspectionNote:
            'Radio #04 pinged Gallery B Repeater at 22:14:55 and 22:15:25 (exact seconds of the 22:15:04 plinth drop), East Corridor at 22:18:35 (5 seconds before the fire door opened), and Mezzanine at 22:21:58 (2 seconds before the fire alarm)—shattering Arthur Vance’s claim that he sat at the Lobby Desk from 21:56 to 22:22.',
        },
        {
          id: 'ev-001-alibis',
          title: 'Hotel Video & Café POS Verification',
          category: 'document',
          summary: 'Zurich bank Zoom server log, hotel keycard log, and Café Lumière receipt.',
          detail:
            'Zurich bank video servers confirm Julian Mercer’s hotel suite IP maintained live two-way audio/video from 21:50 to 22:35. Café Lumière POS terminal #2 printed a card receipt signed by Elena Rostova at 22:41, corroborated by her server and two colleagues.',
          clueLabel: 'Julian & Elena Verified Off-Site',
          inspectionNote:
            'Independent digital and witness records place both Julian Mercer and Elena Rostova miles away throughout the entire theft window.',
        },
        {
          id: 'ev-001-plinth',
          title: 'Vault Plinth #2 Lock Examination',
          category: 'physical',
          summary: 'Microscopic inspection of the display plinth cylinder.',
          detail:
            'Vault Plinth #2 display glass was not shattered; the mechanical service cylinder was unlocked cleanly with a facility service key.',
          clueLabel: 'Plinth Opened With Service Key (No Forced Entry)',
          inspectionNote:
            'Confirms inside facility key access rather than a smash-and-grab, consistent with someone carrying the night guard key ring.',
        },
      ],
      hints: [
        {
          index: 0,
          title: 'Narrow the Building Roster',
          penalty: 100,
        },
        {
          index: 1,
          title: 'Test the Lobby Desk Alibi',
          penalty: 150,
        },
      ],
    },
    hints: [
      {
        index: 0,
        title: 'Narrow the Building Roster',
        penalty: 100,
        text: 'Check which suspects are conclusively placed outside the museum by street cameras, live video logs, and signed POS receipts.',
      },
      {
        index: 1,
        title: 'Test the Lobby Desk Alibi',
        penalty: 150,
        text: 'Arthur Vance swears he never left the Lobby Desk between 21:56 and 22:22. Inspect the Guard Radio Bluetooth Beacon Audit to trace his belt radio.',
      },
    ],
    solution: {
      culpritId: 'suspect-arthur',
      culpritName: 'Arthur Vance',
      correctEvidenceIds: ['ev-001-comms'],
      explanation:
        'Night Guard Arthur Vance stole the Brass Astrolabe during the blackout, propped the East fire door from inside to stash it, and pulled the Mezzanine fire alarm as cover.',
      contradiction:
        'Arthur claimed he sat motionless at the Lobby Security Desk from 21:56 to 22:22, but his own duty belt Radio #04 pinged the Gallery B repeater at 22:14:55 and 22:15:25—the exact moment Plinth #2 dropped to 0g.',
      timelineBreakdown:
        'Arthur locked the East fire door at 21:55, moved into Gallery B during Camera 2’s reboot at 22:15, pushed the East door open from inside at 22:18:40, and pulled the Mezzanine alarm at 22:22 to justify leaving his post.',
      whyOthersAreInnocent: {
        'suspect-clara': 'Turnstile exit at 21:48:05 and exterior street CCTV confirm Clara drove away at 21:51.',
        'suspect-julian': 'Live Zoom telemetry and hotel door logs keep Julian in his suite 3 miles away.',
        'suspect-elena': 'Card POS receipt at 22:41 and witnesses place Elena at Café Lumière.',
      },
    },
  },

  // =========================================================================
  // CASE 2: POISON IN THE GREENHOUSE
  // =========================================================================
  {
    publicCase: {
      id: 'case-002',
      caseNumber: 2,
      date: '2026-12-09',
      title: 'Poison in the Greenhouse',
      subtitle: 'A dose of aconitine slips into a botanist’s afternoon thermos',
      location: 'Ashford Conservatory, Rare Orchid Wing',
      victimOrTarget: 'Dr. Victor Ashford (Acute aconitine poisoning)',
      incidentSummary:
        'Dr. Victor Ashford collapsed at 14:20 in his glass study after pouring a second cup of Darjeeling tea from his desk thermos. Toxicology identified concentrated aconitine extracted from monkshood.',
      timeline: [
        {
          id: 't2-1',
          time: '12:45',
          description: 'Tea Supplier Marcus Bell delivers sealed Darjeeling tins to the kitchen.',
          source: 'Delivery Manifest',
        },
        {
          id: 't2-2',
          time: '13:03',
          description: 'Marcus Bell’s van exits the Conservatory estate front gate.',
          source: 'Gate Camera',
        },
        {
          id: 't2-3',
          time: '13:30',
          description: 'Dr. Ashford drinks his first cup from the thermos, caps it, and walks to the Mist House.',
          source: 'Assistant Log',
        },
        {
          id: 't2-4',
          time: '13:42',
          description: 'Dr. Maya Lin enters the Orchid Wing to leave soil pH charts on the door tray.',
          source: 'Wing Entry Log',
        },
        {
          id: 't2-5',
          time: '13:55',
          description: 'Head Gardener Beatrice Holloway walks through the Orchid Wing toward the shears rack.',
          source: 'Wing Entry Log',
        },
        {
          id: 't2-6',
          time: '14:10',
          description: 'Dr. Ashford returns, pours the remaining tea from the thermos, and drinks it.',
          source: 'Paramedic Report',
        },
        {
          id: 't2-7',
          time: '14:20',
          description: 'Dr. Ashford collapses with acute aconitine symptoms.',
          source: 'Hospital Triage',
        },
      ],
      suspects: [
        {
          id: 'suspect-maya',
          name: 'Dr. Maya Lin',
          role: 'Senior Researcher',
          motive: 'Ashford threatened to retract their joint paper over statistical errors.',
          alibi: 'Dropped off pH charts by the study door at 13:42 wearing muddy gloves and left immediately.',
          demeanor: 'Anxious, cooperative, offers her boots and gloves for inspection.',
        },
        {
          id: 'suspect-owen',
          name: 'Owen Sterling',
          role: 'Estate Nephew',
          motive: 'Ashford planned to remove Owen from the Conservatory trust tomorrow morning.',
          alibi: 'Arrived at the Visitor Atrium at 14:02 and waited there until 14:16.',
          demeanor: 'Irritable, impatient, checks his watch constantly.',
        },
        {
          id: 'suspect-beatrice',
          name: 'Beatrice Holloway',
          role: 'Head Gardener',
          motive: 'Ashford ordered her 40-year-old heritage beds bulldozed for a parking lot.',
          alibi: 'Worked in the Fern Annex from 13:30 to 14:15 except a 1-minute walk to the shears rack at 13:55.',
          demeanor: 'Stoic, tight-lipped, hands tucked into her apron pockets.',
        },
        {
          id: 'suspect-marcus',
          name: 'Marcus Bell',
          role: 'Artisanal Tea Supplier',
          motive: 'Ashford canceled his recurring botanical supply contract last week.',
          alibi: 'Delivered tea tins at 12:45 and drove off the estate at 13:03.',
          demeanor: 'Indignant, waving his signed gate pass.',
        },
      ],
      statements: [
        {
          id: 'st2-maya',
          suspectId: 'suspect-maya',
          timestamp: '15:10',
          topic: 'Doorway Drop-off',
          quote:
            'I left the pH binder on the door tray at 13:42 and went straight back to the lab. My gloves were muddy—I never stepped near his desk.',
        },
        {
          id: 'st2-owen',
          suspectId: 'suspect-owen',
          timestamp: '15:18',
          topic: 'Atrium Wait',
          quote:
            'I never entered the Orchid Wing. I stood right at the Visitor Atrium reception kiosk waiting for Victor from 14:02 until I heard shouting.',
        },
        {
          id: 'st2-beatrice',
          suspectId: 'suspect-beatrice',
          timestamp: '15:25',
          topic: 'Shears Errand',
          quote:
            'I walked straight from the Fern Annex to grab shears at 13:55 and walked straight back. I didn’t open any cabinets or touch his tea.',
        },
        {
          id: 'st2-marcus',
          suspectId: 'suspect-marcus',
          timestamp: '15:34',
          topic: 'Early Delivery',
          quote:
            'I handed sealed tins to the kitchen at 12:45 and left the estate at 13:03. How could I poison a thermos poured over an hour later?',
        },
      ],
      evidence: [
        {
          id: 'ev-002-tox',
          title: 'Toxicology & Tea Batch Report',
          category: 'physical',
          summary: 'Aconitine onset timing and swab of kitchen Darjeeling tins.',
          detail:
            'Aconitine triggers acute symptoms within 8 to 12 minutes of ingestion. Ashford drank his first cup at 13:30 with zero symptoms for 40 minutes; only the 14:10 pour caused his 14:20 collapse. Kitchen tea tins tested completely clean.',
          clueLabel: 'Poison Added Between 13:30 and 14:10',
          inspectionNote:
            'Proves the tea was clean when Marcus Bell left the grounds at 13:03; the poison was slipped into the thermos during Ashford’s Mist House visit.',
        },
        {
          id: 'ev-002-access',
          title: 'Poisonous Flora Cabinet & Atrium Logs',
          category: 'digital',
          summary: 'Electronic keycard audit for the Aconitum cabinet and Atrium CCTV.',
          detail:
            'Atrium camera verifies Owen Sterling waited at reception continuously from 14:02 to 14:16. Inside the storage alcove, the locked Poisonous Flora Cabinet logs every staff keycard unlock.',
          clueLabel: 'Beatrice Keycard #03 Unlocked Aconitum Cabinet at 13:52',
          inspectionNote:
            'Keycard #03 (issued solely to Beatrice Holloway) unlocked the Aconitum napellus extract cabinet at 13:52:18—three minutes before she entered the empty Orchid Wing at 13:55, directly disproving her claim that she opened no cabinets.',
        },
        {
          id: 'ev-002-desk',
          title: 'Study Desk & Mud Trace Sweep',
          category: 'physical',
          summary: 'Trace sweep of the doorway tray, study desk, and thermos lid.',
          detail:
            'Wet peat mud from Dr. Maya Lin’s boots and gloves appears strictly at the doorway tray. The desk and thermos carry zero mud, though a tiny fleck of green Fern Annex grafting wax was found on the thermos neck.',
          clueLabel: 'Zero Mud on Desk; Grafting Wax on Thermos',
          inspectionNote:
            'Corroborates Maya Lin’s doorway-only visit while linking horticultural grafting wax from the Fern Annex to the tampered thermos.',
        },
      ],
      hints: [
        {
          index: 0,
          title: 'Pinpoint the Poisoning Window',
          penalty: 100,
        },
        {
          index: 1,
          title: 'Trace the Aconitum Source',
          penalty: 150,
        },
      ],
    },
    hints: [
      {
        index: 0,
        title: 'Pinpoint the Poisoning Window',
        penalty: 100,
        text: 'Compare the 13:30 cup with the 8–12 minute aconitine onset window. Anyone who left before 13:30 is cleared.',
      },
      {
        index: 1,
        title: 'Trace the Aconitum Source',
        penalty: 150,
        text: 'Check the electronic log on the locked Poisonous Flora Cabinet to see whose personal keycard opened it at 13:52.',
      },
    ],
    solution: {
      culpritId: 'suspect-beatrice',
      culpritName: 'Beatrice Holloway',
      correctEvidenceIds: ['ev-002-access'],
      explanation:
        'Head Gardener Beatrice Holloway unlocked the Poisonous Flora Cabinet at 13:52 with her personal keycard and poisoned Ashford’s thermos three minutes later.',
      contradiction:
        'Beatrice claimed she walked straight to the shears rack at 13:55 without opening any cabinets, yet Keycard #03 unlocked the Aconitum cabinet at 13:52:18.',
      timelineBreakdown:
        'Ashford’s 13:30 cup was unpoisoned. Beatrice unlocked the Aconitum vial at 13:52, dosed the desk thermos at 13:55, and returned to the Fern Annex before Ashford drank the second pour at 14:10.',
      whyOthersAreInnocent: {
        'suspect-marcus': 'Exited the estate at 13:03; kitchen tea tins tested clean and the 13:30 cup was safe.',
        'suspect-owen': 'Atrium video confirms Owen waited at reception from 14:02 to 14:16.',
        'suspect-maya': 'Mud trace sweep proves Maya stopped at the doorway tray and never approached the desk.',
      },
    },
  },

  // =========================================================================
  // CASE 3: THE VANISHED MASTERPIECE CODE
  // =========================================================================
  {
    publicCase: {
      id: 'case-003',
      caseNumber: 3,
      date: '2026-12-10',
      title: 'The Vanished Masterpiece Code',
      subtitle: 'Proprietary firmware disappears from an air-gapped cleanroom terminal',
      location: 'Helix Robotics Lab, Cleanroom 4',
      victimOrTarget: 'Project Kestrel Navigation Firmware (12 GB Repository)',
      incidentSummary:
        'Tamper alerts flagged an unauthorized export of Project Kestrel from Terminal A inside Cleanroom 4 between 02:00 and 02:30. Terminal A has no network card or wireless radio, meaning the thief copied it physically.',
      timeline: [
        {
          id: 't3-1',
          time: '01:45',
          description: 'Automated local backup finishes on Terminal A; OS locks cleanly.',
          source: 'Windows Event Log',
        },
        {
          id: 't3-2',
          time: '02:01',
          description: 'Firmware Engineer Devon Park badges into Cleanroom 4; badges out at 02:09.',
          source: 'Airlock Badge Reader',
        },
        {
          id: 't3-3',
          time: '02:12',
          description: 'QA Lead Nadia Brooks badges into Cleanroom 4; badges out at 02:21.',
          source: 'Airlock Badge Reader',
        },
        {
          id: 't3-4',
          time: '02:23',
          description: 'Hardware Tech Samir Patel badges into Cleanroom 4; badges out at 02:31.',
          source: 'Airlock Badge Reader',
        },
      ],
      suspects: [
        {
          id: 'suspect-devon',
          name: 'Devon Park',
          role: 'Firmware Engineer',
          motive: 'Denied patent co-authorship on Project Kestrel last week.',
          alibi: 'Entered Cleanroom 4 (02:01–02:09) strictly to run a memory diagnostic on Terminal A.',
          demeanor: 'Tired, brisk, points directly to the Windows event logs.',
        },
        {
          id: 'suspect-nadia',
          name: 'Nadia Brooks',
          role: 'QA Lead',
          motive: 'Recently accepted a confidential offer at a rival robotics firm.',
          alibi: 'Entered Cleanroom 4 (02:12–02:21) to run the nightly Windows QA calibration suite.',
          demeanor: 'Polished, calm, speaks in practiced technical jargon.',
        },
        {
          id: 'suspect-samir',
          name: 'Samir Patel',
          role: 'Hardware Technician',
          motive: 'Overheard complaining about missing the quarterly engineering bonus.',
          alibi: 'Entered Cleanroom 4 (02:23–02:31) to swap a faulty thermocouple sensor.',
          demeanor: 'Direct, slightly annoyed, offers his tool roll for inspection.',
        },
        {
          id: 'suspect-chloe',
          name: 'Chloe Vance',
          role: 'Night Sysadmin',
          motive: 'Holds root credentials across Helix servers and deep financial leverage.',
          alibi: 'Remained in Server Room 1 across the hall and never badged into Cleanroom 4.',
          demeanor: 'Confident, amused by the accusation.',
        },
      ],
      statements: [
        {
          id: 'st3-devon',
          suspectId: 'suspect-devon',
          timestamp: '03:10',
          topic: 'Diagnostic Run',
          quote:
            'I logged into Windows under service_diag at 02:05, ran memtest.exe, and walked out at 02:09. Check the Windows Event Log.',
        },
        {
          id: 'st3-nadia',
          suspectId: 'suspect-nadia',
          timestamp: '03:16',
          topic: 'QA Calibration',
          quote:
            'I ran our standard 6-minute QA calibration suite inside Windows on Terminal A between 02:13 and 02:20, then logged out.',
        },
        {
          id: 'st3-samir',
          suspectId: 'suspect-samir',
          timestamp: '03:22',
          topic: 'Sensor Swap',
          quote:
            'I logged into hw_bench at 02:24 to replace a broken thermocouple and verify the temperature curve. I never touched Kestrel.',
        },
        {
          id: 'st3-chloe',
          suspectId: 'suspect-chloe',
          timestamp: '03:28',
          topic: 'Air-Gap Defense',
          quote:
            'Terminal A is air-gapped! You cannot exfiltrate bytes across the hallway from a machine with zero networking.',
        },
      ],
      evidence: [
        {
          id: 'ev-003-hardware',
          title: 'Terminal A Air-Gap Inspection',
          category: 'physical',
          summary: 'Hardware teardown confirming zero network interfaces.',
          detail:
            'Physical inspection confirms Terminal A has no Ethernet controller, no Wi-Fi/Bluetooth card, and epoxy-sealed PCIe slots. Server Room 1 badge logs verify Chloe Vance stayed across the hall from 01:30 to 03:00.',
          clueLabel: 'Air-Gap Verified; Remote Access Impossible',
          inspectionNote:
            'Eliminates Chloe Vance, who never entered Cleanroom 4 and could not reach Terminal A remotely.',
        },
        {
          id: 'ev-003-os',
          title: 'Windows Event Viewer & Rig Telemetry',
          category: 'digital',
          summary: 'Windows OS logins and test-rig temperature telemetry.',
          detail:
            'Windows Event Log records `service_diag` (02:05:10–02:08:40) completing `memtest.exe`, and `hw_bench` (02:24:10–02:29:50) matching the thermocouple step-change. Between 02:09 and 02:24, zero Windows sessions or QA reports exist.',
          clueLabel: 'Devon & Samir Verified; Nadia’s QA Session Missing',
          inspectionNote:
            'Confirms Devon and Samir worked inside Windows as stated, whereas Nadia’s claimed Windows QA session never occurred.',
        },
        {
          id: 'ev-003-uefi',
          title: 'Motherboard UEFI Firmware & Boot Audit',
          category: 'digital',
          summary: 'Tamper-resistant motherboard NVRAM boot history.',
          detail:
            'Even when an OS is bypassed using a Live USB stick, motherboard NVRAM logs every power cycle and external USB boot target.',
          clueLabel: 'External Live-USB Boot (02:13:05–02:20:10)',
          inspectionNote:
            'Terminal A cold-booted into an external Linux USB stick at 02:13:05 (mounting the Kestrel drive raw to evade Windows logging) and rebooted back to Windows at 02:20:10—exclusively during Nadia Brooks’s 02:12–02:21 badge window.',
        },
      ],
      hints: [
        {
          index: 0,
          title: 'Eliminate Remote Suspects & Check Windows Logs',
          penalty: 100,
        },
        {
          index: 1,
          title: 'Look Below the Operating System',
          penalty: 150,
        },
      ],
    },
    hints: [
      {
        index: 0,
        title: 'Eliminate Remote Suspects & Check Windows Logs',
        penalty: 100,
        text: 'Terminal A is air-gapped, clearing Chloe. Compare the Windows Event Log against the three engineers who badged in.',
      },
      {
        index: 1,
        title: 'Look Below the Operating System',
        penalty: 150,
        text: 'One suspect claims they ran a Windows QA suite between 02:13 and 02:20, yet Windows shows nothing. Check the Motherboard UEFI Firmware Audit.',
      },
    ],
    solution: {
      culpritId: 'suspect-nadia',
      culpritName: 'Nadia Brooks',
      correctEvidenceIds: ['ev-003-uefi'],
      explanation:
        'QA Lead Nadia Brooks booted Terminal A from a Live Linux USB stick between 02:13 and 02:20 to image Project Kestrel without leaving Windows audit traces.',
      contradiction:
        'Nadia claimed she ran a 6-minute Windows QA suite inside Cleanroom 4, but Windows logged zero sessions while motherboard UEFI NVRAM recorded an external Live-USB boot from 02:13:05 to 02:20:10.',
      timelineBreakdown:
        'Devon ran memtest cleanly (02:05–02:08). Nadia entered at 02:12, booted an external USB OS at 02:13:05 to copy the repo, rebooted back to Windows at 02:20:10, and exited before Samir arrived at 02:23.',
      whyOthersAreInnocent: {
        'suspect-chloe': 'Never badged into Cleanroom 4; Terminal A is physically air-gapped.',
        'suspect-devon': 'Windows Event Log confirms Devon ran memtest.exe at 02:05–02:08.',
        'suspect-samir': 'Windows log and thermocouple telemetry confirm Samir’s work at 02:24–02:29.',
      },
    },
  },

  // =========================================================================
  // CASE 4: THE SUNKEN LEDGER
  // =========================================================================
  {
    publicCase: {
      id: 'case-004',
      caseNumber: 4,
      date: '2026-12-11',
      title: 'The Sunken Ledger',
      subtitle: 'A shipping reserve ledger vanishes during a coastal gale',
      location: 'Harborlight Shipping Co., Pier 9 Office',
      victimOrTarget: 'Harborlight Double-Entry Reserve Ledger & Safe Archive',
      incidentSummary:
        'CFO Hannah Sterling returned from Chicago at 07:30 to find the Pier 9 vault unlocked and the paper reserve ledger proving $400k in missing tariffs gone. The safe keypad was opened with the Executive Master Code at 22:12.',
      timeline: [
        {
          id: 't4-1',
          time: '20:00',
          description: 'Pier 9 office closes; storm gusts reach 50 knots.',
          source: 'Office Security',
        },
        {
          id: 't4-2',
          time: '20:35',
          description: 'Port Authority issues Red Gale Alert #14 across the North Island channel.',
          source: 'Port Authority Log',
        },
        {
          id: 't4-3',
          time: '22:00',
          description: 'Dispatcher Liam O’Connor completes Coast Guard VHF check-in from Pier 9 desk.',
          source: 'Coast Guard Log',
        },
        {
          id: 't4-4',
          time: '22:12',
          description: 'Second-floor safe unlocked with the Executive Master Code (known only to Hannah and Victor).',
          source: 'Safe Keypad Memory',
        },
        {
          id: 't4-5',
          time: '22:30',
          description: 'Liam O’Connor completes second Coast Guard VHF check-in from Pier 9 desk.',
          source: 'Coast Guard Log',
        },
      ],
      suspects: [
        {
          id: 'suspect-victor',
          name: 'Victor Hale',
          role: 'Managing Partner',
          motive: 'Signatures on the ledger implicate him in $400k of missing tariffs.',
          alibi: 'Rode the 21:00 harbor ferry to North Island and stayed home all night.',
          demeanor: 'Smooth, authoritative, waves a pre-stamped commuter ticket.',
        },
        {
          id: 'suspect-tariq',
          name: 'Tariq Mansour',
          role: 'Dock Foreman',
          motive: 'Locked in a bitter overtime pay dispute with management.',
          alibi: 'Securing barges on Pier 12 half a mile away from 20:30 to 23:30.',
          demeanor: 'Blunt, exhausted, smelling of diesel and salt spray.',
        },
        {
          id: 'suspect-sonia',
          name: 'Sonia Reyes',
          role: 'External Auditor',
          motive: 'Suspected of consulting for a rival shipping syndicate.',
          alibi: 'Remained in her downtown hotel room from 20:15 onward.',
          demeanor: 'Calm, professional, offers her hotel folio.',
        },
        {
          id: 'suspect-liam',
          name: 'Liam O’Connor',
          role: 'Night Dispatcher',
          motive: 'Carries gambling debts and works inside Pier 9.',
          alibi: 'Remained in the ground-floor radio booth checking in at 22:00 and 22:30.',
          demeanor: 'Nervous about his debts, eager to play back the radio logs.',
        },
      ],
      statements: [
        {
          id: 'st4-victor',
          suspectId: 'suspect-victor',
          timestamp: '08:15',
          topic: 'North Island Ferry',
          quote:
            'I left at 20:50, rode the 21:00 ferry to North Island in the storm, and never came back. My stamped 21:00 ticket stub proves it.',
        },
        {
          id: 'st4-tariq',
          suspectId: 'suspect-tariq',
          timestamp: '08:22',
          topic: 'Pier 12 Crane Log',
          quote:
            'Check Winch #3 telemetry at Pier 12—I was holding the dead-man switch every twenty minutes until 23:30.',
        },
        {
          id: 'st4-sonia',
          suspectId: 'suspect-sonia',
          timestamp: '08:30',
          topic: 'Downtown Hotel',
          quote:
            'I signed for room service at 21:30 and my car never left the hotel valet garage.',
        },
        {
          id: 'st4-liam',
          suspectId: 'suspect-liam',
          timestamp: '08:36',
          topic: 'Radio Booth',
          quote:
            'The storm floodgate sealed the interior stairs at 20:15, and I was on the wired booth mic with the Coast Guard at 22:00 and 22:30.',
        },
      ],
      evidence: [
        {
          id: 'ev-004-transit',
          title: 'Port Authority Marine Transit Bulletin',
          category: 'document',
          summary: 'Official Harbor Master suspension notice for North Island ferries.',
          detail:
            'Harborlight staff carry pre-stamped multi-ride commuter stubs. Under Red Gale Alert #14 at 20:35, Port Control logged 50-knot sustained winds across the channel.',
          clueLabel: '21:00 North Island Ferry Canceled at 20:35',
          inspectionNote:
            'All North Island ferry crossings were suspended at 20:35 and chained at Slip 2 until 06:00. Victor Hale’s alibi that he rode the 21:00 ferry home is impossible.',
        },
        {
          id: 'ev-004-telemetry',
          title: 'Winch, Hotel Valet & Coast Guard Logs',
          category: 'digital',
          summary: 'Pier 12 crane cycles, hotel valet/room-service folio, and VHF audio.',
          detail:
            'Winch #3 logged Tariq’s dead-man switch at 20:55, 21:18, 21:42, 22:07, 22:31, and 22:58. Downtown Hotel verified Sonia’s 21:30 signed tray and parked car. Coast Guard confirmed Liam’s wired booth mic at 22:00 and 22:30 behind the sealed floodgate.',
          clueLabel: 'Tariq, Sonia & Liam Pinned to Stations at 22:12',
          inspectionNote:
            'Independent machine telemetry confirms none of the other three suspects could reach the 2nd-floor safe at 22:12.',
        },
        {
          id: 'ev-004-safe',
          title: 'Safe Keypad & Exterior Catwalk Sweep',
          category: 'physical',
          summary: 'Master Code entry log and wet shoe prints from the 2nd-floor catwalk.',
          detail:
            'The safe opened cleanly at 22:12 with the Executive Master Code (known solely to Victor Hale and CFO Hannah Sterling, verified in Chicago).',
          clueLabel: 'Executive Master Code Used at 22:12',
          inspectionNote:
            'With Hannah Sterling in Chicago, Victor Hale was the only person in town holding the Master Code.',
        },
      ],
      hints: [
        {
          index: 0,
          title: 'Test the Weather Alibi',
          penalty: 100,
        },
        {
          index: 1,
          title: 'A Ticket Stub Is Not a Boarding Pass',
          penalty: 150,
        },
      ],
    },
    hints: [
      {
        index: 0,
        title: 'Test the Weather Alibi',
        penalty: 100,
        text: 'Tariq, Sonia, and Liam all have machine-logged alibis. Check the Port Authority Marine Transit Bulletin to test Victor’s 21:00 ferry claim.',
      },
      {
        index: 1,
        title: 'A Ticket Stub Is Not a Boarding Pass',
        penalty: 150,
        text: 'The 21:00 North Island ferry was canceled at 20:35—matching the 22:12 Executive Master Code entry.',
      },
    ],
    solution: {
      culpritId: 'suspect-victor',
      culpritName: 'Victor Hale',
      correctEvidenceIds: ['ev-004-transit'],
      explanation:
        'Managing Partner Victor Hale faked his ferry departure, entered Pier 9 via the 2nd-floor exterior catwalk, and used his Executive Master Code at 22:12 to take the ledger.',
      contradiction:
        'Victor swore he rode the 21:00 ferry to North Island, yet Port Authority logs prove the 21:00 ferry was canceled at 20:35 due to 50-knot gales.',
      timelineBreakdown:
        'With Hannah Sterling in Chicago, Victor remained onshore after 20:35, accessed the 2nd-floor catwalk while Liam was in the ground-floor radio booth, and unlocked the safe at 22:12.',
      whyOthersAreInnocent: {
        'suspect-tariq': 'Pier 12 Winch #3 telemetry logs Tariq operating the crane every 20–25 minutes.',
        'suspect-sonia': 'Signed room-service receipt at 21:30 and valet logs place Sonia downtown.',
        'suspect-liam': 'Wired Coast Guard VHF check-ins at 22:00/22:30 and sealed floodgate clear Liam.',
      },
    },
  },

  // =========================================================================
  // CASE 5: THE LAST CURTAIN CALL
  // =========================================================================
  {
    publicCase: {
      id: 'case-005',
      caseNumber: 5,
      date: '2026-12-12',
      title: 'The Last Curtain Call',
      subtitle: 'A soprano’s throat spray is spiked mid-performance before a live broadcast',
      location: 'Grand Lyric Theater, Stage Left Prop Room',
      victimOrTarget: 'Lead Soprano Isabella Marchetti (Sedated before Act III)',
      incidentSummary:
        'During the live televised gala of La Traviata, Isabella Marchetti used her throat spray at 21:02 and collapsed eight minutes later. Toxicology traced the sedative to the atomizer bottle left on Stage Left Prop Table B during Act II.',
      timeline: [
        {
          id: 't5-1',
          time: '20:30',
          description: 'Isabella sprays her throat at Stage Left, sets the bottle on Prop Table B, and walks onstage.',
          source: 'Stage Manager Cue Sheet',
        },
        {
          id: 't5-2',
          time: '20:35',
          description: 'Act II runs uninterrupted for 20 minutes; Isabella remains onstage throughout.',
          source: 'Live Broadcast Feed',
        },
        {
          id: 't5-3',
          time: '20:55',
          description: 'Act II curtain falls; backstage corridor fills for intermission.',
          source: 'Stage Manager Cue Sheet',
        },
        {
          id: 't5-4',
          time: '21:02',
          description: 'Isabella sprays her throat in Dressing Room 1 and collapses at 21:10.',
          source: 'Theater Medic Report',
        },
      ],
      suspects: [
        {
          id: 'suspect-camille',
          name: 'Camille Laurent',
          role: 'Understudy Soprano',
          motive: 'Replacing Isabella puts her live on national television.',
          alibi: 'Watched Act II from the Balcony Sound Booth with the engineer (20:25–21:05).',
          demeanor: 'Thrilled yet defensive, points to the booth crew.',
        },
        {
          id: 'suspect-marco',
          name: 'Marco Bellini',
          role: 'Conductor’s Assistant',
          motive: 'Terminated effective Monday after Isabella criticized his tempo cues.',
          alibi: 'Stood at the Orchestra Pit monitor stand through Act II and intermission (20:30–21:08).',
          demeanor: 'Bitter about his firing, crosses his arms tightly.',
        },
        {
          id: 'suspect-gideon',
          name: 'Gideon Shaw',
          role: 'Prop & Rigging Master',
          motive: 'Isabella publicly humiliated him over a broken prop tiara in rehearsal.',
          alibi: 'Remained aloft on the Fly Loft Catwalk 35 feet above stage from 20:30 to 20:58.',
          demeanor: 'Gruff, wiping black rigging grease off his knuckles.',
        },
        {
          id: 'suspect-diane',
          name: 'Dr. Diane Wu',
          role: 'Company Physician',
          motive: 'Carries liquid sedatives in her kit; Isabella disputed her private bill.',
          alibi: 'Sat in Auditorium Row C Seat 12 for Act II and mingled in the Front Lobby until 21:12.',
          demeanor: 'Composed, clinically detached.',
        },
      ],
      statements: [
        {
          id: 'st5-camille',
          suspectId: 'suspect-camille',
          timestamp: '21:40',
          topic: 'Balcony Booth',
          quote:
            'I was up in the Balcony Sound Booth with the broadcast engineer studying camera cues from 20:25 until 21:05.',
        },
        {
          id: 'st5-marco',
          suspectId: 'suspect-marco',
          timestamp: '21:46',
          topic: 'Orchestra Pit',
          quote:
            'I never left the Orchestra Pit! The pit score-camera records my stand nonstop.',
        },
        {
          id: 'st5-gideon',
          suspectId: 'suspect-gideon',
          timestamp: '21:52',
          topic: 'Catwalk Shift',
          quote:
            'I was up on the Fly Loft Catwalk managing backdrop weights from 20:30 straight through 20:58. I never climbed down until intermission.',
        },
        {
          id: 'st5-diane',
          suspectId: 'suspect-diane',
          timestamp: '21:58',
          topic: 'Auditorium & Lobby',
          quote:
            'Ushers and donors saw me in Row C during Act II and at the Front Lobby champagne bar during intermission.',
        },
      ],
      evidence: [
        {
          id: 'ev-005-cameras',
          title: 'Booth, Pit & Auditorium Logs',
          category: 'testimony',
          summary: 'Broadcast booth CCTV, Orchestra Pit score-cam, and donor photos.',
          detail:
            'Balcony Sound Booth CCTV shows Camille beside the engineer (20:25–21:05). Pit score-cam shows Marco at his stand (20:28–21:08). Timestamped gala photos place Dr. Wu in Row C at 20:45 and the Front Lobby at 21:01.',
          clueLabel: 'Camille, Marco & Dr. Wu Continuously Recorded Off-Backstage',
          inspectionNote:
            'Video and donor photography leave zero unrecorded time for Camille, Marco, or Diane to reach Prop Table B.',
        },
        {
          id: 'ev-005-rigging',
          title: 'Fly Loft Ladder Hatch Sensor',
          category: 'digital',
          summary: 'OSHA magnetic hatch switch on the caged Fly Loft ladder.',
          detail:
            'During Act II, backdrop drops ran on pre-programmed automated winches. The single ladder down from the Fly Loft Catwalk has a magnetic safety hatch sensor.',
          clueLabel: 'Catwalk Hatch Opened at 20:41:12 & Closed at 20:52:40',
          inspectionNote:
            'While automated winches ran Act II, Gideon Shaw climbed down the Fly Loft ladder at 20:41:12 and stayed at stage level alone in the deserted Prop Room for 11 minutes before climbing back aloft at 20:52:40—contradicting his alibi.',
        },
        {
          id: 'ev-005-bottle',
          title: 'Throat Spray Bottle Forensics',
          category: 'physical',
          summary: 'Swab of the unscrewed atomizer neck from Prop Table B.',
          detail:
            'Lab swab of the atomizer threads revealed smears of black gaffer-tape adhesive mixed with hemp counterweight rigging grease.',
          clueLabel: 'Hemp Rigging Grease Found on Bottle Threads',
          inspectionNote:
            'Corroborates backstage rigging-crew contact on the spiked spray bottle.',
        },
      ],
      hints: [
        {
          index: 0,
          title: 'Check the Continuous Video Feeds',
          penalty: 100,
        },
        {
          index: 1,
          title: 'Verify the Catwalk Ladder',
          penalty: 150,
        },
      ],
    },
    hints: [
      {
        index: 0,
        title: 'Check the Continuous Video Feeds',
        penalty: 100,
        text: 'Camille, Marco, and Dr. Wu are all continuously recorded away from Stage Left. Test the alibi of the suspect stationed aloft.',
      },
      {
        index: 1,
        title: 'Verify the Catwalk Ladder',
        penalty: 150,
        text: 'Gideon claims he stayed on the Fly Loft Catwalk from 20:30 to 20:58. Check the Fly Loft Ladder Hatch Sensor.',
      },
    ],
    solution: {
      culpritId: 'suspect-gideon',
      culpritName: 'Gideon Shaw',
      correctEvidenceIds: ['ev-005-rigging'],
      explanation:
        'Prop & Rigging Master Gideon Shaw climbed down from the Fly Loft Catwalk mid-Act II while automated winches ran the cues and spiked Isabella’s throat spray.',
      contradiction:
        'Gideon swore he stayed aloft on the Fly Loft Catwalk from 20:30 to 20:58, but the OSHA ladder hatch sensor proved he climbed down at 20:41:12 and stayed at stage level for 11 minutes.',
      timelineBreakdown:
        'Isabella left her spray on Prop Table B at 20:30. Gideon descended at 20:41:12 during the automated Act II cues, spiked the atomizer (leaving hemp rigging grease), and climbed back aloft at 20:52:40.',
      whyOthersAreInnocent: {
        'suspect-camille': 'Balcony Sound Booth camera confirms Camille stayed upstairs from 20:25 to 21:05.',
        'suspect-marco': 'Orchestra Pit score-cam shows Marco uninterrupted at his stand until 21:08.',
        'suspect-diane': 'Ushers and timestamped photos place Dr. Wu in Row C at 20:45 and the Front Lobby at 21:01.',
      },
    },
  },

  // =========================================================================
  // CASE 6: THE SILENT OBSERVATORY
  // =========================================================================
  {
    publicCase: {
      id: 'case-006',
      caseNumber: 6,
      date: '2026-12-13',
      title: 'The Silent Observatory',
      subtitle: 'A priceless meteorite is swapped for a painted decoy during a blizzard',
      location: 'Crestview Mountain Observatory, Dome 2',
      victimOrTarget: 'The Dawn Fragment (1.2 kg Meteoric Iron Specimen)',
      incidentSummary:
        'Between midnight and 01:00 during a blizzard, the Dawn Fragment inside Dome 2’s sealed Spectrometer Chamber was swapped for a rock painted metallic gray.',
      timeline: [
        {
          id: 't6-1',
          time: '23:45',
          description: 'Dr. Theo Lindqvist seals the Spectrometer Chamber and walks down to the Dormitory Lounge.',
          source: 'Dome 2 Chamber Log',
        },
        {
          id: 't6-2',
          time: '00:10',
          description: 'Blizzard trips ridge power; diesel generator engages after 12 seconds.',
          source: 'Power Telemetry',
        },
        {
          id: 't6-3',
          time: '00:17',
          description: 'Grad Fellow Maya Thorne walks from the Lounge into Dorm Room 4.',
          source: 'Dorm Hall Camera',
        },
        {
          id: 't6-4',
          time: '01:05',
          description: 'Dr. Lindqvist returns to Dome 2 and discovers the painted decoy.',
          source: 'Incident Report',
        },
      ],
      suspects: [
        {
          id: 'suspect-theo',
          name: 'Dr. Theo Lindqvist',
          role: 'Chief Astronomer',
          motive: 'Needs $500k immediately to rescue his private research foundation.',
          alibi: 'Sat in the Dormitory Lounge with two grad students from 23:45 to 01:02.',
          demeanor: 'Shaken, frustrated that calibration data were ruined.',
        },
        {
          id: 'suspect-maya',
          name: 'Maya Thorne',
          role: 'Graduate Fellow',
          motive: 'Furious after Theo rejected her thesis data; holds spare keys to Dome 2.',
          alibi: 'Left the Lounge at 00:15 and stayed inside Dorm Room 4 from 00:17 onward.',
          demeanor: 'Defensive, admits she argued with Theo earlier.',
        },
        {
          id: 'suspect-carlos',
          name: 'Carlos Vega',
          role: 'Dome Mechanic',
          motive: 'Deep personal debts; knows every mechanical latch in Dome 2.',
          alibi: 'Stayed inside the Generator Shed from 23:50 to 00:55 stabilizing the turbine.',
          demeanor: 'Matter-of-fact, wearing grease-stained insulated coveralls.',
        },
        {
          id: 'suspect-ingrid',
          name: 'Prof. Ingrid Solberg',
          role: 'Visiting Geologist',
          motive: 'Campaigned to transfer the meteorite to the National Museum; brought rock-cutting gear.',
          alibi: 'Slept alone in wooden Guest Cabin B from 23:00 until 01:15.',
          demeanor: 'Polite, academic, insists her field kit stayed locked all night.',
        },
      ],
      statements: [
        {
          id: 'st6-theo',
          suspectId: 'suspect-theo',
          timestamp: '01:30',
          topic: 'Lounge Witnesses',
          quote:
            'Two grad students sat across the Lounge table from me from 23:45 until I walked back to Dome 2 at 01:02.',
        },
        {
          id: 'st6-maya',
          suspectId: 'suspect-maya',
          timestamp: '01:38',
          topic: 'Dorm Room 4',
          quote:
            'I walked into Dorm Room 4 at 00:17 and never opened my door again until the alarm.',
        },
        {
          id: 'st6-carlos',
          suspectId: 'suspect-carlos',
          timestamp: '01:44',
          topic: 'Generator Shed',
          quote:
            'It’s a 10-minute climb up to Dome 2 in waist-deep snow, and I was logging manual throttle adjustments every five minutes.',
        },
        {
          id: 'st6-ingrid',
          suspectId: 'suspect-ingrid',
          timestamp: '01:50',
          topic: 'Guest Cabin B',
          quote:
            'Guest Cabin B doesn’t even have smart locks—I was asleep from 23:00 to 01:15 and never stepped out into that blizzard.',
        },
      ],
      evidence: [
        {
          id: 'ev-006-alibis',
          title: 'Lounge, Dorm Hall & Generator Logs',
          category: 'digital',
          summary: 'Lounge coffee-bar webcam, Dorm Hall camera, and diesel PIN panel.',
          detail:
            'Lounge webcam and two students confirm Theo never left until 01:02. Dorm Hall camera shows Maya entering Room 4 at 00:17 without exiting until 01:10. Diesel panel logs Carlos’s PIN at 00:05, 00:11, 00:16, 00:22, 00:27, 00:33, 00:38, 00:44, and 00:49.',
          clueLabel: 'Theo, Maya & Carlos Pinned Away From Dome 2',
          inspectionNote:
            'Continuous witness and machine telemetry eliminate Theo, Maya, and Carlos during the 00:00–01:00 theft window.',
        },
        {
          id: 'ev-006-decoy',
          title: 'Decoy Rock XRF & Saw-Blade Forensics',
          category: 'physical',
          summary: 'Spectrometer composition scan and toolmark analysis on the painted decoy.',
          detail:
            'The decoy was carved to 1.2 kg and sprayed matte metallic gray. X-ray fluorescence (XRF) and microscopic toolmark analysis were performed on its freshly cut base.',
          clueLabel: 'Oslo Porphyry Basalt & Zircon Saw-Blade Residue',
          inspectionNote:
            'XRF proves the decoy is Oslo Porphyry Basalt—identical to calibration blocks inside Prof. Ingrid Solberg’s Pelican case #IS-09—and its fresh cut carries trace synthetic zircon grit unique to her personal field rock-saw.',
        },
        {
          id: 'ev-006-cabin',
          title: 'Guest Cabin B Lock Inspection',
          category: 'physical',
          summary: 'Door hardware survey of Guest Cabin B.',
          detail:
            'Guest Cabin B uses an analog brass deadbolt with zero electronic entry telemetry.',
          clueLabel: 'Cabin B Has No Electronic Door Sensor',
          inspectionNote:
            'Explains why Ingrid thought her midnight hike from Cabin B would leave no digital record.',
        },
      ],
      hints: [
        {
          index: 0,
          title: 'Eliminate the Digitally Tracked Staff',
          penalty: 100,
        },
        {
          index: 1,
          title: 'Trace the Decoy Rock Material',
          penalty: 150,
        },
      ],
    },
    hints: [
      {
        index: 0,
        title: 'Eliminate the Digitally Tracked Staff',
        penalty: 100,
        text: 'Check the Lounge webcam, Dorm Hall camera, and Generator Shed PIN log—three suspects could not reach Dome 2.',
      },
      {
        index: 1,
        title: 'Trace the Decoy Rock Material',
        penalty: 150,
        text: 'Inspect the Decoy Rock XRF & Saw-Blade Forensics to match the rock stock and saw grit to a specific suspect’s field kit.',
      },
    ],
    solution: {
      culpritId: 'suspect-ingrid',
      culpritName: 'Prof. Ingrid Solberg',
      correctEvidenceIds: ['ev-006-decoy'],
      explanation:
        'Visiting Geologist Prof. Ingrid Solberg carved a decoy from her Oslo basalt samples with her rock-saw and swapped it for the Dawn Fragment while staff were pinned elsewhere.',
      contradiction:
        'Ingrid relied on Guest Cabin B having no electronic door sensor to claim she slept all night, yet the decoy inside Dome 2 was cut from her own Oslo Porphyry Basalt stock with synthetic zircon grit from her personal saw.',
      timelineBreakdown:
        'Theo stayed in the Lounge (23:45–01:02), Maya stayed in Room 4 (00:17+), and Carlos logged generator adjustments every 5 minutes—leaving Ingrid as the sole person able to hike from Cabin B to Dome 2.',
      whyOthersAreInnocent: {
        'suspect-theo': 'Lounge webcam and two grad students confirm Theo stayed in the Lounge until 01:02.',
        'suspect-maya': 'Dorm Hall camera confirms Maya entered Room 4 at 00:17 and stayed inside.',
        'suspect-carlos': 'Generator Shed PIN entries every 5 minutes prove Carlos never made the 10-minute blizzard trek.',
      },
    },
  },
];

export function getAllCaseSummaries(): CaseSummary[] {
  return CASE_RECORDS.map(({ publicCase }) => ({
    id: publicCase.id,
    caseNumber: publicCase.caseNumber,
    date: publicCase.date,
    title: publicCase.title,
    subtitle: publicCase.subtitle,
    location: publicCase.location,
  }));
}

export function findCaseRecord(caseId: string): StoredCaseRecord | undefined {
  return CASE_RECORDS.find((record) => record.publicCase.id === caseId);
}

export function getDailyCaseRecord(dateStr?: string): StoredCaseRecord {
  if (dateStr) {
    const exact = CASE_RECORDS.find((r) => r.publicCase.date === dateStr);
    if (exact) return exact;

    const parsed = Date.parse(dateStr);
    if (!Number.isNaN(parsed)) {
      const dayIndex = Math.floor(parsed / 86_400_000);
      const idx =
        ((dayIndex % CASE_RECORDS.length) + CASE_RECORDS.length) %
        CASE_RECORDS.length;
      const picked = CASE_RECORDS[idx];
      if (picked) return picked;
    }
  }
  const first = CASE_RECORDS[0];
  if (!first) {
    throw new Error('CASE_RECORDS must contain at least one case.');
  }
  return first;
}

/**
 * Returns a strict deep-cloned PublicCase containing zero server-side solution fields.
 */
export function toPublicCase(record: StoredCaseRecord): PublicCase {
  const pc = record.publicCase;
  return {
    id: pc.id,
    caseNumber: pc.caseNumber,
    date: pc.date,
    title: pc.title,
    subtitle: pc.subtitle,
    location: pc.location,
    victimOrTarget: pc.victimOrTarget,
    incidentSummary: pc.incidentSummary,
    timeline: pc.timeline.map((t) => ({ ...t })),
    suspects: pc.suspects.map((s) => ({ ...s })),
    statements: pc.statements.map((st) => ({ ...st })),
    evidence: pc.evidence.map((ev) => ({ ...ev })),
    hints: pc.hints.map((h) => ({ ...h })),
  };
}
