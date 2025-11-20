import Matter from 'matter-js';

export const createPhysicsEngine = (element) => {
  const engine = Matter.Engine.create();
  const render = Matter.Render.create({
    element: element,
    engine: engine,
    options: {
      width: window.innerWidth,
      height: window.innerHeight,
      wireframes: false,
      background: 'transparent'
    }
  });

  // Add mouse control
  const mouse = Matter.Mouse.create(render.canvas);
  const mouseConstraint = Matter.MouseConstraint.create(engine, {
    mouse: mouse,
    constraint: {
      stiffness: 0.2,
      render: {
        visible: false
      }
    }
  });

  Matter.World.add(engine.world, mouseConstraint);
  render.mouse = mouse;

  // Add walls
  const walls = [
    Matter.Bodies.rectangle(window.innerWidth / 2, -10, window.innerWidth, 20, { isStatic: true }), // Top
    Matter.Bodies.rectangle(window.innerWidth / 2, window.innerHeight + 10, window.innerWidth, 20, { isStatic: true }), // Bottom
    Matter.Bodies.rectangle(-10, window.innerHeight / 2, 20, window.innerHeight, { isStatic: true }), // Left
    Matter.Bodies.rectangle(window.innerWidth + 10, window.innerHeight / 2, 20, window.innerHeight, { isStatic: true }) // Right
  ];

  Matter.World.add(engine.world, walls);

  return { engine, render, runner: Matter.Runner.create() };
};

export const createBodyFromElement = (element, world) => {
  const rect = element.getBoundingClientRect();
  const body = Matter.Bodies.rectangle(
    rect.x + rect.width / 2,
    rect.y + rect.height / 2,
    rect.width,
    rect.height,
    {
      restitution: 0.8,
      friction: 0.1,
      density: 0.04
    }
  );
  
  Matter.World.add(world, body);
  return body;
};
