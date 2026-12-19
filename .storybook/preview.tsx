import type { Preview } from '@storybook/react-vite'
import '../src/styles/tokens.css';
import '../src/styles/fonts.css';
import '../src/styles/typography.css';
import '../src/styles/scrollbars.css';
import '../src/styles/scrollbars';

const preview: Preview = {
  // Dark theme is paused: always light. Restore the theme toolbar and decorator from git history to bring it back.
  decorators: [
    (Story) => {
      document.documentElement.setAttribute('data-theme', 'light');
      return Story();
    },
  ],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
};

export default preview;