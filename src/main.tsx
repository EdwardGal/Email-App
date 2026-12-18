import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'
import styles from './app.module.scss';
import { App } from './App'

const rootElement = document.getElementById('app');
if (!rootElement) {
  throw new Error('The app root element was not found');
}
rootElement.className = styles.app;

const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
