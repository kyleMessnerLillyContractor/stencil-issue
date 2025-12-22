import { newSpecPage } from '@stencil/core/testing';
import { MyComponent } from './my-component';

describe('my-component', () => {
  it('renders', async () => {
    await newSpecPage({
      components: [MyComponent],
      html: '<my-component></my-component>',
    });
  });
});
