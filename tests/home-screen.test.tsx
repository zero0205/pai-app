import { render, screen } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import HomeScreen from '../app/index';

test('shows the title at the initial route', async () => {
  await render(
    <SafeAreaProvider
      initialMetrics={{
        frame: { x: 0, y: 0, width: 360, height: 640 },
        insets: { top: 24, right: 0, bottom: 24, left: 0 },
      }}
    >
      <HomeScreen />
    </SafeAreaProvider>,
  );

  expect(screen.getByRole('header', { name: 'Travel Expense' })).toBeOnTheScreen();
});
