const gearing = {
  id: 'gearing',
  title: 'Gearing & Power Transmission',
  description: 'Gear ratios, speed vs torque tradeoffs, and choosing between gears, chain, and belt.',
  blocks: [
    {
      type: 'text',
      html: `
        <h2>Why We Need Gearing</h2>
        <p>FRC motors spin fast — a NEO motor free-spins at 5,880 RPM, and a Kraken X60 at 6,000 RPM. Connecting a motor directly to a wheel at those speeds would make the robot uncontrollably fast and generate almost no usable force. Gearing solves both problems: it reduces the output speed and amplifies the output torque proportionally.</p>
        <p>This is the fundamental mechanical tradeoff: <strong>speed and torque are inversely related</strong>. If you increase mechanical advantage (more torque), you decrease speed by the same factor, and vice versa. Energy is conserved — you cannot get more power out than you put in.</p>
        <h2>Gear Ratios</h2>
        <p>A gear ratio describes the relationship between input speed and output speed. A ratio of <strong>10:1</strong> means the motor turns 10 times for every 1 turn of the output. The output spins at 1/10 the motor speed and produces 10× the motor's torque (ignoring friction losses).</p>
        <p>The general formulas:</p>
        <ul>
          <li><code>Output Speed = Motor Speed ÷ Gear Ratio</code></li>
          <li><code>Output Torque = Motor Torque × Gear Ratio × Efficiency</code></li>
        </ul>
      `,
    },
    {
      type: 'quiz',
      id: 'mech-gear-q1',
      question: 'A motor spins at 6,000 RPM and is connected to a gearbox with a 12:1 ratio. What is the output shaft speed?',
      options: ['72,000 RPM', '6,012 RPM', '500 RPM', '50 RPM'],
      correctIndex: 2,
      explanation: '6,000 ÷ 12 = 500 RPM. The 12:1 reduction means the output rotates 12 times slower than the motor. In exchange, the output torque is 12× higher (accounting for gearbox efficiency, typically 85–95%). This is a very common drivetrain-range gear ratio.',
    },
    {
      type: 'text',
      html: `
        <h2>Speed vs. Torque Tradeoffs</h2>
        <p>Picking a gear ratio is always a tradeoff. Here is how to think about it for common FRC mechanisms:</p>
        <h3>Drivetrain</h3>
        <p>Most teams target a free speed of <strong>14–18 ft/s</strong> (4.3–5.5 m/s) for tank drives and 15–20 ft/s for swerve. Faster robots cannot accelerate quickly and are harder to control. Calculate your target free speed and work backwards from the motor's RPM and wheel diameter to find the right ratio. The formula: <code>Free Speed (ft/s) = (Motor RPM ÷ Ratio) × Wheel Circumference</code>.</p>
        <h3>Arms and Elevators</h3>
        <p>These mechanisms need to move against gravity, so they require high torque. Very high gear ratios (20:1 to 200:1) are common. A ratio that is too low means the mechanism cannot hold position or lifts slowly; too high and it becomes painfully slow.</p>
        <h3>Flywheels</h3>
        <p>Shooter flywheels need high speed and low inertia. Ratios are typically 1:1 or even speed-increasing (less than 1:1) if the mechanism wheel is smaller than the motor's effective wheel size.</p>
      `,
    },
    {
      type: 'callout',
      variant: 'tip',
      html: '<strong>Use a design calculator:</strong> JVN\'s Mechanical Design Calculator (also called the "JVN Calc") is the standard FRC tool for choosing gear ratios. It lets you input motor choice, target speed or cycle time, and mechanism details, then calculates optimal ratios and predicts performance.',
    },
    {
      type: 'image',
      src: 'https://wcproducts.com/cdn/shop/files/WCPSingleStageGearbox_front_2_1024x1024.png?v=1709245658',
      alt: 'WCP Single Stage Gearbox',
      caption: 'WCP Single Stage Gearbox — a common COTS spur gearbox for FRC. Accepts a variety of ratio plates to target different output speeds.',
      size: 'small',
    },
    {
      type: 'quiz',
      id: 'mech-gear-q2',
      question: 'Your arm is barely able to hold position against gravity at the current 15:1 gear ratio. What change would help?',
      options: [
        'Decrease the ratio to 8:1 to make it faster',
        'Increase the ratio to 30:1 to increase output torque',
        'Add a more powerful motor with the same ratio',
        'Switch to a belt drive for higher efficiency',
      ],
      correctIndex: 1,
      explanation: 'Increasing the gear ratio increases output torque — exactly what is needed when a mechanism cannot hold against gravity. Going from 15:1 to 30:1 doubles the holding torque (at the cost of halving the speed). Adding a more powerful motor would also work but is more expensive and may exceed weight budget. A higher ratio is usually the right first fix.',
    },
    {
      type: 'text',
      html: `
        <h2>Types of Power Transmission</h2>
        <p>Once you have chosen a ratio, you need to physically connect the motor to the mechanism. There are three main methods in FRC:</p>
        <h3>Gears (Spur and Planetary)</h3>
        <p><strong>Spur gears</strong> are flat gears with straight teeth that mesh directly. They are efficient, compact, and great for fixed ratios between parallel shafts. Planetary gearboxes (like the WCP Gearbox or Andymark CIM Sport) use an internal ring gear + planet gears to achieve high ratios in a very small package — this is what's inside most FRC gearboxes.</p>
        <p>Limitations: gears must be precisely spaced, they can be noisy, and metal chips from gear wear can contaminate bearings.</p>
        <h3>Chain and Sprocket (#25, #35)</h3>
        <p>A roller chain loops around two sprockets to transfer power between shafts that may be far apart or at odd positions. Chain is forgiving of minor shaft misalignment, easy to adjust, and cheap. It is the standard for drivetrain final stages and conveyor belts.</p>
        <p>Limitation: chain stretches over time and must be tensioned. Loose chain skips sprocket teeth, which can be catastrophic mid-match. Most teams use a chain tensioner or design in adjustability.</p>
        <h3>Belt and Pulley (GT2, HTD)</h3>
        <p>Synchronous belts (toothed belts) loop around pulleys. They are quieter than chain, lighter, and require no lubrication. They are widely used for shooter flywheels, elevator stages, and mechanisms where smooth, low-noise operation matters.</p>
        <p>Limitation: belts can snap under shock loads and have lower torque capacity than chain of the same size. They also require precise center-to-center distance between pulleys — less adjustable than chain.</p>
      `,
    },
    {
      type: 'table',
      headers: ['Method', 'Best For', 'Advantages', 'Disadvantages'],
      rows: [
        ['Spur gears', 'Compact mechanism stages', 'Efficient, no stretch, compact', 'Must be precisely spaced, metal-on-metal'],
        ['Planetary gearbox', 'High ratio in small volume', 'Very high ratios, integrated', 'Less serviceable in field'],
        ['#25 Chain', 'Drivetrain final drive, long runs', 'Forgiving, adjustable, cheap', 'Stretches, needs tensioning, noisy'],
        ['GT2/HTD Belt', 'Flywheels, elevators, light loads', 'Quiet, light, no lubrication', 'Can snap under shock, less adjustable'],
      ],
    },
    {
      type: 'image',
      src: 'https://docs.wpilib.org/en/stable/_images/layout.jpg',
      alt: 'Differential drive robot showing chain and sprocket power transmission',
      caption: 'A typical differential drive layout. Chain and sprocket connect the gearbox output shaft to the driven wheels — note how chain allows the two shafts to be separated by several inches.',
      size: 'full',
    },
    {
      type: 'quiz',
      id: 'mech-gear-q3',
      question: 'You are designing an elevator that runs a continuous loop (like a belt driven by a sprocket). The shafts are 18 inches apart. Which power transmission method is most appropriate?',
      options: [
        'Spur gears — they are the most efficient',
        'Belt and pulley — quieter and lighter for this span',
        'Chain and sprocket — handles the distance and load reliably with easy tensioning',
        'Direct drive — no transmission is needed for an elevator',
      ],
      correctIndex: 2,
      explanation: 'Chain and sprocket is the right choice for an elevator final drive with an 18-inch shaft separation. Chain handles the span easily, tolerates minor misalignment in the elevator rails, and can be tensioned as it stretches during the season. Belt would work too, but chain is more robust to the shock loads and debris an elevator encounters. Spur gears are not practical for 18-inch shaft separation.',
    },
    {
      type: 'text',
      html: `
        <h2>Compound Gear Ratios</h2>
        <p>When you need a higher ratio than a single stage provides, you can combine stages. The overall ratio of a compound gear train is the <strong>product</strong> of each stage's ratio.</p>
        <p>Example: a two-stage gearbox with a 4:1 first stage and a 3:1 second stage gives an overall ratio of 4 × 3 = <strong>12:1</strong>.</p>
        <p>This principle applies whether you are combining spur gears, chains, or belts. Most FRC gearboxes are compound gear trains — that is how they achieve ratios like 20:1 in a compact housing.</p>
      `,
    },
    {
      type: 'quiz',
      id: 'mech-gear-q4',
      question: 'A gearbox has three stages: 3:1, then 4:1, then 2:1. What is the overall gear ratio?',
      options: ['9:1', '18:1', '24:1', '12:1'],
      correctIndex: 2,
      explanation: '3 × 4 × 2 = 24. The overall ratio of a compound gear train is always the product of the individual stage ratios. This is why multi-stage gearboxes can achieve such high ratios in a compact form: each small ratio multiplies the previous one.',
    },
  ],
}

export default gearing
