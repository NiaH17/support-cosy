import { POD_RESET_STEPS_EN as POD_RESET_STEPS } from '../lib/podReset'

// English version of troubleshooting.fr.js. Same structure: keep the two files in step.
// Translated from the French content (Cosy R290, installation manual FRV1). Review before relying on it on site.

// ── Quick checks ──────────────────────────────────────────────────────────────

const QUICK_CHECKS = [
  {
    id: 'no-heat',
    title: 'No heating',
    icon: '🌡️',
    steps: [
      { title: 'Check heating mode', detail: 'Is the unit in heating mode? Check the thermostat or the Octopus app.' },
      { title: 'Check the setpoint', detail: 'Is the setpoint temperature higher than the current room temperature?' },
      { title: 'Check for error codes', detail: 'Is an error code showing on the hub or in the app?' },
      { title: 'Check system pressure', detail: 'Is the pressure between 1.5 and 2.5 bar on the gauge?' },
      { title: 'Check the emitters', detail: 'Are all radiator valves and underfloor heating zones open?' },
      { title: 'Check the flow', detail: 'If the flow seems insufficient, carry out an air purge of the system.' },
    ],
    link: { label: 'See the air purge procedure', section: 'procedures', item: 'Air purge' },
  },
  {
    id: 'no-dhw',
    title: 'No domestic hot water',
    icon: '🚿',
    steps: [
      { title: 'Check hot water mode', detail: 'Is hot water mode enabled on the thermostat or in the app?' },
      { title: 'Check the hot water setpoint', detail: 'Is the hot water setpoint above 45°C?' },
      { title: 'Check the cylinder wiring', detail: 'Is the cylinder correctly wired and powered?' },
      { title: 'Check the cylinder thermistor', detail: 'Is the thermistor in the correct pocket of the cylinder with heat paste applied?' },
    ],
  },
  {
    id: 'noise',
    title: 'Unusual noise',
    icon: '🔊',
    steps: [
      { title: 'Identify the source', detail: 'Is it the indoor or outdoor unit? Gurgling often indicates air in the system.' },
      { title: 'Check for air in the system', detail: 'If gurgling: carry out an air purge. See the purge procedure.' },
      { title: 'Check the outdoor unit fixings', detail: 'Check that the screws and brackets of the outdoor unit are tight.' },
      { title: 'Check the fan', detail: 'Inspect the outdoor fan for an obstruction or foreign object.' },
    ],
    link: { label: 'See the air purge procedure', section: 'procedures', item: 'Air purge' },
  },
  {
    id: 'commissioning-quick',
    title: 'Problem during commissioning',
    icon: '⚙️',
    steps: [
      { title: 'Pod will not connect', detail: 'Remove the batteries, hold down the boost button while re-inserting them, and wait for the red LED to stop flashing (about 15 seconds): the LED turns purple and flashes.' },
      { title: 'Hub will not connect to Wi-Fi', detail: 'Check that a 2.4 GHz network is available. If dual band, temporarily turn off the 5 GHz.' },
      { title: 'Customer app cannot find the hub', detail: 'Check the customer is signed in to their Octopus account, then Devices → Add an Octopus device → Scan the hub QR code.' },
    ],
    link: { label: 'See all commissioning problems', section: 'commissioning-issues' },
  },
]

// ── Error codes ───────────────────────────────────────────────────────────────

const ERROR_CODES = [
  'Low or blocked flow',
  'No communication with the heat pump',
  'Fan speed low / blocked',
  'Fan communication lost',
  'Faulty fan',
  'No communication with the manifold',
  'AC supply undervoltage',
  'Inverter communication lost',
  'Discharge temperature sensor — low value or short circuit',
  'Superheat low / high',
  'Inverter programming failure',
  'Lockout: drive',
]

const FAN_GUIDE = {
  causes: [
    'Loose Main Fan connector on the AC board',
    'Blocked fan',
    'Loose Modbus cable connection on the DC board',
  ],
  steps: [
    { step: 1, title: 'Check for a blocked fan', detail: 'If a rubbing noise is audible, use a torch to check whether something has fallen through the fan guard.' },
    { step: 2, title: 'Check the fan connector on the AC board', detail: 'Check that the Main Fan connector on the AC board is fully plugged in and not loose.', image: { src: '/images/troubleshooting/ac-pcb.png', caption: 'AC board — Main Fan connector', hotspots: [ { id: 'ac-fan-plug', pos: { x: 0.4793, y: 0.1250 }, type: 'circle', radius: 0.08, label: 'Main Fan connector' } ] } },
    { step: 3, title: 'Check the fan connector on the DC board', detail: 'Check that the Main Fan connection on the DC board is fully plugged in and not loose.', image: { src: '/images/troubleshooting/dc-pcb.png', caption: 'DC board — Main Fan connector', hotspots: [ { id: 'dc-fan-plug', pos: { x: 0.5809, y: 0.2925 }, type: 'circle', radius: 0.08, label: 'Main Fan connector' } ] } },
    { step: 4, title: 'Check the supply voltage', detail: 'Check that the supply voltage to the Main Fan from the AC board is 230V AC.' },
  ],
  testButton: { label: 'Test the fan connections', path: '/depannage/test-ventilateur' },
  escalate: true,
}

const INVERTER_GUIDE = {
  causes: [
    'A problem with the Modbus connection to the inverter',
    'Incorrect Modbus connection in the unit or the hub',
    'Damaged Modbus cable',
    'Faulty AC board',
    'Faulty inverter',
    'V4 not seated correctly or faulty',
  ],
  steps: [
    { step: 1, title: 'Check Modbus cable continuity', detail: 'Check the continuity of the Modbus cable between the unit and the hub.' },
    { step: 2, title: 'Check the Modbus at the inverter', detail: 'Confirm that the Modbus cable going into the inverter is tight in the terminals and that the conductors are inside the ferrules.' },
    { step: 3, title: 'Check the AC board LEDs', detail: 'Confirm that the AC board LEDs are lit. If not, check the power supply to the board.' },
    { step: 4, title: 'Test the inverter', detail: 'Check that the supply voltage to the inverter is correct and that the output voltages to the compressor and the choke (Cosy 6 and 9) are balanced.' },
    { step: 5, title: 'Check the V4 valve', detail: 'Check the seating and the coil of the V4 valve.' },
  ],
  testButton: { label: 'Test the inverter', path: '/depannage/test-onduleur' },
  escalate: true,
}

const GUIDES = {
  'Low or blocked flow': {
    causes: [
      'Blocked filter and strainer',
      'Air in the system',
      'Restrictions in the system',
    ],
    steps: [
      { step: 1, title: 'Check all filters', detail: 'Check that all filters are clean, including the one at the front of the unit and the magnetic filter strainer.' },
      { step: 2, title: 'Carry out an air purge in AP mode', detail: 'Make sure there are no air locks in high-level pipework. Follow the air purge procedure.', link: { label: 'Open the air purge procedure', procedure: 'purge-air' } },
      { step: 3, title: 'Check valves and radiators', detail: 'Check that all valves and all radiators are fully open.' },
      { step: 4, title: 'AP mode — increase the pump speed', detail: 'If the error persists, go into AP mode and set the pump speed to 100% to push any remaining air out of the system.', images: [ { src: '/images/troubleshooting/upm4xxl-pump.png', caption: 'Grundfos UPM4XXL pump' } ] },
    ],
    note: 'If an air purge is not possible because the fault is active, power cycle the heat pump from the isolator. Wait a few minutes, switch it back on, then immediately carry out an air purge via AP mode.',
    escalate: true,
  },

  'No communication with the heat pump': {
    causes: [
      'Loss of power to the heat pump (tripped breaker, isolator off or faulty electrical connection)',
      'The Modbus cable was wired incorrectly in the unit or the hub',
      'The Modbus cable is damaged or the termination is loose',
      'Ferrules crimped on the insulation rather than the conductor',
      'Faulty AC / DC board',
      'Loose Modbus connections on the inverter',
      'Damage or a poor connection on the link cable between the AC board and the DC board',
    ],
    steps: [
      { step: 1, title: 'Check the isolator', detail: 'Confirm that the isolator is on and that no supply breaker has tripped.' },
      { step: 2, title: 'Check the AC board LED', detail: 'Confirm that the LED on the AC board is flashing.', image: { src: '/images/troubleshooting/ac-pcb.png', caption: 'AC board — layout', hotspots: [ { id: 'ac-led', pos: { x: 0.5083, y: 0.8775 }, label: 'LED' } ] } },
      { step: 3, title: 'Check the DC board LEDs', detail: 'The Eyes and Heart LEDs on the DC board should be flashing. If not, check all connections on both boards.', image: { src: '/images/troubleshooting/dc-pcb.png', caption: 'DC board V1.6 — layout', hotspots: [ { id: 'dc-led', pos: { x: 0.5299, y: 0.5575 }, label: 'LEDs (Eyes and Heart)' } ] } },
      { step: 4, title: 'Check the power connections', detail: 'Check the supply to the heat pump at the terminal block.' },
      { step: 5, title: 'Check the Modbus wiring', detail: 'Confirm the Modbus terminations in the unit and the hub, then check the cable for continuity.' },
      { step: 6, title: 'Check the Modbus connection at the inverter', detail: 'Check the connection on the side of the inverter at the green terminal block.' },
      { step: 7, title: 'Check the Modbus connections on the AC board', detail: 'Check the Modbus connections to make sure that: everything is connected correctly and nothing is loose, the connector is correctly inserted in the AC board, the wires are in the right orientation.' },
    ],
    image: { src: '/images/troubleshooting/ac-pcb-modbus.png', caption: 'AC board — Modbus connector' },
    escalate: true,
  },

  'Fan speed low / blocked': FAN_GUIDE,
  'Fan communication lost': FAN_GUIDE,
  'Faulty fan': FAN_GUIDE,

  'No communication with the manifold': {
    causes: ['This fault requires remote diagnosis by the Octopus team'],
    steps: [
      { step: 1, title: 'Contact the Octopus team', detail: 'This error cannot be resolved on site. Please submit a support request and the Octopus team will carry out a remote diagnosis.' },
    ],
    escalate: true,
  },

  'AC supply undervoltage': {
    causes: ['This fault is common during commissioning — it usually clears by itself, but should be investigated if it persists.'],
    steps: [
      { step: 1, title: 'Power cycle the unit', detail: 'Switch the unit off and on again. Listen for a click after switching off to confirm it has fully shut down.' },
      { step: 2, title: 'Check the supply voltage', detail: 'Confirm that 230V is present at the main supply terminals of the heat pump.' },
      { step: 3, title: 'Check the inverter voltages', detail: 'Check that the supply voltage to the inverter is correct and that the output voltages to the compressor and the choke (Cosy 6 and 9) are balanced.' },
    ],
    testButton: { label: 'Test the inverter', path: '/depannage/test-onduleur' },
    escalate: true,
  },

  'Inverter communication lost': INVERTER_GUIDE,

  'Discharge temperature sensor — low value or short circuit': {
    causes: [
      'The discharge sensor (T10) is loose',
      'High discharge temperatures',
      'DHW thermistor in the wrong pocket of the cylinder',
      'The unit cannot distribute heat in the installation',
    ],
    steps: [
      { step: 1, title: 'Check the DHW thermistor', detail: 'Confirm that the DHW thermistor is in the correct pocket of the cylinder.' },
      { step: 2, title: 'Check the T10 NTC sensor', detail: 'Confirm that the T10 NTC sensor is correctly seated at its termination point on the inverter.' },
      { step: 3, title: 'Test the resistance of the T10 NTC sensor', detail: 'Remove the T10 sensor and test the resistance between the two T10 cables. Use the resistance table to check that the values match the current temperature at the sensor.' },
      { step: 4, title: 'Check the terminal block', detail: 'Confirm that the terminal block is correctly seated in the inverter and that the green plug is fully inserted.' },
      { step: 5, title: 'Check the seating of the V1 valve', detail: 'This check is done by lifting the unit cover, but requires an AC board v1.6 (contact the Cosy team for the procedure).' },
    ],
    note: 'After testing the T10 sensor, reconnect the cables to the green plug on the inverter and make sure it is fully inserted. If any values are abnormal, contact the Cosy team.',
    escalate: true,
  },

  'Superheat low / high': {
    causes: [
      'The unit cannot discharge heat into the system',
      'Faulty or stuck V1 valve',
      'Possibly low refrigerant charge',
    ],
    steps: [
      { step: 1, title: 'Power cycle the unit and the hub', detail: 'Switch the unit and the hub off and on again to see whether the fault clears.' },
      { step: 2, title: 'Open all emitters', detail: 'Check that all radiators, underfloor heating loops and other emitters in the system are fully open.' },
      { step: 3, title: 'Check the seating of the V1 valve', detail: 'Confirm that the V1 valve is correctly seated. Note: the unit must be fitted with a v1.6 board for this check.' },
      { step: 4, title: 'Check the V1 valve connection on the DC board', detail: 'Confirm that the V1 valve connection on the DC board is secure.' },
      { step: 5, title: 'Check the V1 wiring', detail: 'Inspect the V1 valve wiring for any visible damage.' },
      { step: 6, title: 'Check the DHW cylinder thermistor', detail: 'Confirm that the DHW cylinder thermistor is in the correct pocket and that heat paste has been applied.' },
    ],
    escalate: true,
  },

  'Inverter programming failure': INVERTER_GUIDE,
  'Lockout: drive': INVERTER_GUIDE,
}

// ── Commissioning issues ──────────────────────────────────────────────────────

const COMMISSIONING_ISSUE_CODES = [
  'Pod will not pair',
  'Hub will not connect to Wi-Fi',
  'Cannot connect the customer app to the hub',
  'Cosy Hub test',
]

const COMMISSIONING_GUIDES = {
  'Pod will not pair': {
    causes: [
      'Connection problems to the hub',
      'Low battery in the pod',
      'Connection interrupted while pairing the pod',
      'Not enough time allowed for the pods to establish the connection',
    ],
    steps: [
      { step: 1, title: 'Check the distance to the hub', detail: 'Make sure the pod is close enough to the hub and is not disturbed by large metal objects nearby. Also consider the number of walls between them: a pod in a garage may struggle to connect to a hub upstairs on the other side of the property.' },
      { step: 2, title: 'Check the pod connection strength', detail: 'The pod connection strength can be checked in the "Pods" section in AP installer mode. Value in dBm: from -30 (good) to -70 (poor).' },
      { step: 3, title: 'Allow time to connect', detail: 'Pods send a signal every 2 minutes: allow 2 to 10 minutes for pods to connect in AP mode. Once connected to the customer\'s device, allow a similar delay for the pods to appear. Refreshing the app can clear "low battery" errors. To check the connection, try your own phone next to the hub: if the Wi-Fi is patchy or weak, the hub will probably struggle to connect too.' },
      { step: 4, title: 'Check the pod can reconnect', detail: 'Follow these steps:', sub: POD_RESET_STEPS },
    ],
    note: 'If the pod stays stuck in pairing mode after the reset, the likely cause is interference from another Zigbee device (e.g. Philips Hue bulbs). If interference is suspected: (1) switch off power to all other possible devices, (2) try pairing the pods again, (3) if still stuck, reset as above, (4) remove the hub and pods from the property and try pairing with the hub powered separately outside the property.',
    escalate: true,
  },

  'Hub will not connect to Wi-Fi': {
    causes: [
      'The customer\'s Wi-Fi is off or out of range',
      'No 2.4 GHz signal available (required by the hub)',
      'Dual-band Wi-Fi — the 5.0 GHz band interferes with the 2.4 GHz connection',
    ],
    steps: [
      { step: 1, title: 'Check the customer\'s Wi-Fi', detail: 'Make sure the customer\'s Wi-Fi is on and in range.' },
      { step: 2, title: 'Check the 2.4 GHz signal', detail: 'Confirm that the customer\'s Wi-Fi has a 2.4 GHz signal available — it is required by the hub.' },
      { step: 3, title: 'Turn off 5.0 GHz if dual band', detail: 'If the customer has dual-band Wi-Fi (2.4 GHz & 5.0 GHz), ask them to turn off the 5.0 GHz network and try connecting the Cosy Hub again.' },
      { step: 4, title: 'Turn 5.0 GHz back on after connecting', detail: 'Once the Cosy Hub is connected to the Wi-Fi, the 5.0 GHz network can be turned back on.' },
    ],
    escalate: true,
  },

  'Cannot connect the customer app to the hub': {
    causes: [
      'Customer not signed in to the Octopus app',
      'The customer does not have an Octopus account',
      'Wrong pairing method used in the app',
    ],
    steps: [
      { step: 1, title: 'Check the customer is signed in to the Octopus app', detail: 'Existing customers should use their usual account. New customers should have been given an account at the time of sale — if they have none, contact the Cosy support team.' },
      { step: 2, title: 'Go to the app home page', detail: 'On the app home page, select the face icon in the right-hand corner.' },
      { step: 3, title: 'Go to Add an Octopus device', detail: 'Go to Devices → Add an Octopus device.' },
      { step: 4, title: 'Scan the hub QR code', detail: 'Scan the QR code on the hub using the built-in camera.' },
    ],
    escalate: true,
  },

  'Cosy Hub test': {
    description: 'Check that all the hub wiring is correctly terminated, that all terminals are tight and that there is 230V at the mains supply. If all the wiring is correct, the pods are connected and the hub is connected/online, but problems persist, disconnect all cables leaving only the mains supply and carry out the following checks:',
    steps: [
      { step: 1, title: 'Test the heating relay', detail: 'During a call for heat via the pods, confirm that the hub heating LED turns white and that the relay clicks audibly. If there are several zones, repeat for each pod/zone.' },
      { step: 2, title: 'Test the zone 1 heating port terminals', detail: 'On the zone 1 heating port terminals, using a two-wire test, confirm 230V between L+PE and L+N. The CH terminal is a switched line and should only show 230V during a call for heat.' },
      { step: 3, title: 'Test the hot water port terminals', detail: 'On the hot water port terminals, confirm 230V between L+PE and L+N. The DHW terminal is a switched line and should only show 230V during a call for heat.' },
      { step: 4, title: 'Test the zone 2 and AUX/zone 3 ports', detail: 'The zone 2 and AUX/zone 3 ports, left disconnected, are not live. Tested for continuity, they will show an open circuit with no call for heat, and 0 Ω or more during a call for heat.' },
    ],
    image: { src: '/images/procedures/hub-wiring-diagram.png', caption: 'Cosy Hub — wiring diagram' },
  },
}

export default { QUICK_CHECKS, ERROR_CODES, GUIDES, COMMISSIONING_ISSUE_CODES, COMMISSIONING_GUIDES }
