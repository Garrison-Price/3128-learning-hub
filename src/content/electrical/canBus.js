const canBus = {
  id: 'can-bus',
  title: 'CAN Bus',
  description: 'How CAN bus works, wiring topology, device IDs, termination, and troubleshooting.',
  blocks: [
    {
      type: 'text',
      html: `
        <h2>What is CAN Bus?</h2>
        <p><strong>CAN (Controller Area Network) bus</strong> is a differential serial communication protocol originally developed for automotive use. In FRC, it connects the roboRIO to motor controllers, the Power Distribution Hub/Panel, pneumatics controllers, and other smart devices using just two wires shared among all devices on the network.</p>
        <p>The key word is <em>differential</em>: data is sent as the voltage <em>difference</em> between two wires (CANH and CANL), not as voltage relative to ground. This makes CAN highly resistant to electrical noise — important on a robot with spinning motors that generate lots of electromagnetic interference (EMI).</p>
        <h2>CAN Bus Wiring Topology</h2>
        <p>CAN bus uses a <strong>daisy-chain topology</strong>: devices are connected in series, one after another, with the two bus wires running through each device. The roboRIO is at one end, and the last device on the chain must have a <strong>termination resistor</strong> (120 Ω) to prevent signal reflections.</p>
        <p>This is fundamentally different from a star topology (like USB hubs). You cannot run separate wires from the roboRIO to each device — they must all share the same chain.</p>
      `,
    },
    {
      type: 'image',
      src: 'https://docs.wpilib.org/en/stable/_images/daisychain.png',
      alt: 'CAN bus daisy-chain topology diagram',
      caption: 'CAN bus daisy-chain topology. All devices share the same two wires; the last device in the chain must have a 120 Ω termination resistor.',
      size: 'full',
    },
    {
      type: 'callout',
      variant: 'info',
      html: '<strong>Correct topology:</strong> roboRIO → Device A → Device B → Device C → [120 Ω terminator]<br /><strong>Incorrect topology:</strong> roboRIO → Device A; roboRIO → Device B; roboRIO → Device C (star topology — do not do this)',
    },
    {
      type: 'quiz',
      id: 'elec-can-q1',
      question: 'Your CAN bus has the roboRIO connected to one Talon FX, which connects to a second Talon FX, which connects to a Spark MAX. Where should the 120 Ω termination resistor be placed?',
      options: [
        'At the roboRIO, before the first device',
        'Between the two Talon FX controllers',
        'At the Spark MAX — the last device on the chain',
        'CAN bus does not require termination resistors',
      ],
      correctIndex: 2,
      explanation: 'The 120 Ω termination resistor must be placed at the far end of the CAN bus chain — the device farthest from the roboRIO. In this case, that is the Spark MAX. Without proper termination, signal reflections cause communication errors, especially at higher message rates. The roboRIO itself has a built-in terminator at its end of the bus.',
    },
    {
      type: 'text',
      html: `
        <h2>CAN Wire Colors</h2>
        <p>CAN bus uses two wires with a specific color convention that must be followed:</p>
        <ul>
          <li><strong>Yellow</strong> — CAN High (CANH)</li>
          <li><strong>Green</strong> — CAN Low (CANL)</li>
        </ul>
        <p>These wires should ideally be twisted together to cancel out electromagnetic interference (twisted pair). Many pre-made CAN cables are already twisted. When making your own, twist the yellow and green wires at approximately one twist per inch.</p>
        <p>On the PDP and PDH, CANH and CANL are labeled and broken out to dedicated terminals. On motor controllers (Talon FX, Spark MAX), CAN connections are made via the same terminals on each device as part of the daisy-chain.</p>
      `,
    },
    {
      type: 'image',
      src: 'https://docs.wpilib.org/en/stable/_images/can-bus-sparks.jpg',
      alt: 'CAN bus wiring through two SPARK MAX motor controllers',
      caption: 'CAN bus daisy-chained through SPARK MAX controllers. Yellow (CANH) and green (CANL) wires enter one side and exit the other.',
      size: 'medium',
    },
    {
      type: 'quiz',
      id: 'elec-can-q2',
      question: 'Which color is CAN High (CANH)?',
      options: ['Green', 'Yellow', 'Red', 'White'],
      correctIndex: 1,
      explanation: 'Yellow is CAN High (CANH) and green is CAN Low (CANL). This color convention is defined by the FRC wiring standard. Swapping them will prevent CAN communication from working, so always double-check polarity when making or repairing CAN connections.',
    },
    {
      type: 'text',
      html: `
        <h2>Device IDs</h2>
        <p>Every device on the CAN bus must have a <strong>unique device ID</strong>. Most FRC motor controllers support IDs from 0 to 62. If two devices share an ID, they will both respond to every command and the bus will be unreliable.</p>
        <p>IDs are configured either through vendor software (CTRE's Tuner X, REV Hardware Client) or the roboRIO web dashboard. Best practice is to decide on a consistent ID scheme before the season and document it:</p>
        <ul>
          <li>Drive motors: IDs 1–6 (for a 6-motor drive)</li>
          <li>Arm/intake motors: IDs 10–19</li>
          <li>PDH/PDP: ID 1 (default, usually left alone)</li>
        </ul>
        <p>Always configure IDs on a fresh controller before installing it on the robot. Do not assume a new controller came with a unique ID — many default to ID 0 or 1, which will conflict with other devices.</p>
      `,
    },
    {
      type: 'quiz',
      id: 'elec-can-q3',
      question: 'You add a new Spark MAX to the robot and your drive code suddenly becomes erratic — motors randomly stop or reverse. What CAN bus issue should you investigate first?',
      options: [
        'The CAN bus termination resistor has failed',
        'The new Spark MAX is using the same device ID as an existing motor controller',
        'The new Spark MAX is wired with CANH and CANL reversed',
        'The roboRIO CAN port has reached its maximum device count',
      ],
      correctIndex: 1,
      explanation: 'A duplicate device ID is the most common cause of erratic CAN behavior after adding a new device. New controllers often default to ID 0 or ID 1 — IDs that are almost always already in use. When two devices share an ID, they both receive commands intended for the other, causing unpredictable behavior. Always set a unique ID before installing a new CAN device.',
    },
    {
      type: 'text',
      html: `
        <h2>Diagnosing CAN Bus Problems</h2>
        <p>CAN issues almost always fall into a few categories:</p>
        <ul>
          <li><strong>Device not found</strong> — check physical connections, confirm the device has power, verify the ID in vendor software</li>
          <li><strong>High CAN bus utilization or timeouts</strong> — too many high-frequency status frames; reduce status frame rates for devices that don't need fast updates</li>
          <li><strong>Intermittent disconnections</strong> — loose connector in the daisy-chain (check all CAN terminals), bad twisted pair, or missing terminator</li>
          <li><strong>Duplicate IDs</strong> — two devices responding to the same address; use vendor tools to scan and reassign</li>
        </ul>
      `,
    },
    {
      type: 'callout',
      variant: 'tip',
      html: '<strong>Use vendor diagnostic tools during setup:</strong> CTRE Tuner X and the REV Hardware Client can scan the CAN bus and show all connected devices with their IDs and fault states. Run these tools whenever you add or move CAN devices, not just when something breaks.',
    },
    {
      type: 'quiz',
      id: 'elec-can-q4',
      question: 'During a CAN bus inspection, you notice the roboRIO is reporting high CAN bus utilization (>90%) even when the robot is idle. What is the most likely cause and solution?',
      options: [
        'Too many devices on the bus — remove some motor controllers',
        'Motor controllers are sending status frames too frequently; reduce their status frame rates in code',
        'The termination resistor is the wrong value; replace it with 100 Ω',
        'The roboRIO CAN port is failing and must be replaced',
      ],
      correctIndex: 1,
      explanation: 'High CAN utilization at idle usually means motor controllers are broadcasting status frames (velocity, current, temperature, etc.) at their default high rates. Most devices default to sending multiple status frames at 10–50 ms intervals. If you have many devices, this adds up quickly. The solution is to reduce the update rate on status frames you don\'t need frequently — for example, only reading temperature once per second instead of 20 times per second.',
    },
  ],
}

export default canBus
