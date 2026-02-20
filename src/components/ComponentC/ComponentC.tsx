import { Component, Mixin, h } from '@stencil/core';
import { MyMixin2 } from '../../mixin/my-mixin2';

@Component({
  tag: 'component-c',
  shadow: true,
})
export class ComponentC extends Mixin(MyMixin2) {
  render() {
    return <div />;
  }
}
