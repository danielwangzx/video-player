import { render } from '@testing-library/react';
import { Button } from './components';

describe('ui components', () => {
  it('renders button text', () => {
    const { getByText } = render(<Button>Join</Button>);
    expect(getByText('Join')).toBeTruthy();
  });
});
