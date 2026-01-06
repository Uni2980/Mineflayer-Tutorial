const mineflayer = require('mineflayer');
const { pathfinder, Movements, goals } = require('mineflayer-pathfinder');
const { GoalBlock } = goals;
const { Vec3 } = require('vec3');

const bot = mineflayer.createBot({
  host: 'localhost', // ServerIP
  port: 25565,        // Port
  username: 'BOT',  // BotName
  version: false
});

bot.loadPlugin(pathfinder);

bot.once('spawn', () => {
  const mcData = require('minecraft-data')(bot.version);
  const defaultMove = new Movements(bot, mcData);
  bot.pathfinder.setMovements(defaultMove);
  bot.chat('Hello!');
});

bot.on('chat', (username, message) => {
  if (username === bot.username) return;

  const prefix = `@${bot.username} `;
  if (!message.startsWith(prefix)) return;

  const cmd = message.slice(prefix.length).trim().toLowerCase();
  const pos = bot.entity.position.floored();

  let target;
  if (cmd === 'up')    target = pos.offset(0, 0, -1); 
  if (cmd === 'down')  target = pos.offset(0, 0,  1); 
  if (cmd === 'left')  target = pos.offset(-1, 0, 0); 
  if (cmd === 'right') target = pos.offset( 1, 0, 0); 

  if (!target) return;

  bot.pathfinder.setGoal(new GoalBlock(target.x, target.y, target.z));
});
