import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button type="button" onClick={() => setCount(count + 1)}>
      Clicks: {count}
    </button>
  );
}

describe('test setup', () => {
  it('renders React and supports keyboard interaction', async () => {
    const user = userEvent.setup();
    render(<Counter />);

    await user.tab();
    await user.keyboard('{Enter}');

    expect(screen.getByRole('button', { name: 'Clicks: 1' })).toHaveFocus();
  });

  it('cleans up the document between tests', () => {
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
