import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import Home from '../../src/app/page'; // Assuming your home page is src/app/page.tsx

test('Home page renders correctly', () => {
  render(<Home />);
  expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  // Add more assertions based on your actual home page content
});
