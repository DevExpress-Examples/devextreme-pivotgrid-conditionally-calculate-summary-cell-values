import { describe, it, expect, vi } from 'vitest';

import { mount } from '@vue/test-utils';
import Content from '../HomeContent.vue';

vi.mock('devextreme/ui/pivot_grid/data_source', () => vi.importActual('devextreme/cjs/ui/pivot_grid/data_source'));

describe('Content', () => {
  it('renders properly', async () => {
    const wrapper = mount(Content, { attachTo: document.body });
    await vi.waitFor(() => {
      expect(wrapper.find('.dx-pivotgrid .dx-pivotgrid-area-data').text()).toContain('$');
      expect(wrapper.find('.dx-pivotgrid .dx-pivotgrid-vertical-headers').text()).toContain('North America');
    });
    wrapper.unmount();
  });
});
