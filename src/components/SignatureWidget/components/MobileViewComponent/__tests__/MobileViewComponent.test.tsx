import React from 'react';
import { shallow } from 'enzyme';
import Button from '#web-components/components/Button';
import Typography from '#web-components/components/Typography';
import MobileViewComponent from '../MobileViewComponent';

describe('MobileViewComponent', () => {
  const props = {
    title: 'title',
    description: 'description',
    buttonText: 'buttonText',
    onClick: jest.fn(),
  };

  it('should render components', () => {
    const wrapper = shallow(<MobileViewComponent {...props} />);
    expect(wrapper.find(Typography).length).toEqual(2);
    expect(wrapper.find(Button)).toBeDefined();
  });
});
