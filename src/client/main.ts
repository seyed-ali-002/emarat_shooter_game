import './styles.css';
import { Game } from './core/Game';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('Application root element (#app) was not found.');
}

const game = new Game(app);
game.start();

window.addEventListener('beforeunload', () => game.dispose(), { once: true });
