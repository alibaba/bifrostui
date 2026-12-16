"use strict";(self.webpackChunk_bifrostui_monorepo=self.webpackChunk_bifrostui_monorepo||[]).push([[900],{20935:function(n,e,c){c.r(e),c.d(e,{default:function(){return t.default}});var t=c(59269)},92106:function(n,e,c){c.r(e),c.d(e,{default:function(){return t.default}});var t=c(74853)},8948:function(n,e){e.Z=`import React, { useState } from 'react';
import { Button, Alert, CSSTransition } from '@bifrostui/react';
import './index.less';

const StackDemo = () => {
  const [open, setOpen] = useState(true);

  const transitionClasses = {
    enter: 'slide-enter',
    enterActive: 'slide-enter-active',
    enterDone: 'slide-enter-done',
    exit: 'slide-exit',
    exitActive: 'slide-exit-active',
    exitDone: 'slide-exit-done',
  };

  return (
    <div
      style={{
        width: '300px',
        height: '100px',
        overflow: 'hidden',
      }}
    >
      <Button
        onClick={() => {
          setOpen((prev) => !prev);
        }}
        style={{
          marginBottom: '18px',
        }}
      >
        {open ? 'Exit' : 'Enter'}
      </Button>
      <CSSTransition
        in={open}
        timeout={300}
        unmountOnExit={false}
        classNames={transitionClasses}
      >
        <Alert className="my-node" color="success">
          \u8FC7\u6E21\u8FC7\u7A0B\u4E2D\u4F1A\u4FEE\u6539className
        </Alert>
      </CSSTransition>
    </div>
  );
};

export default StackDemo;
`},85634:function(n,e){e.Z=`.slide-enter {
  transform: translate3d(-100%, 0, 0);
}

.slide-enter-active {
  will-change: transform;
  transform: translate3d(0%, 0, 0);
  transition: transform 300ms ease 0ms;
}

.slide-enter-done {
  transform: translate3d(0%, 0, 0);
}

.slide-exit {
  transform: translate3d(0%, 0, 0);
}

.slide-exit-active {
  will-change: transform;
  transform: translate3d(-100%, 0, 0);
  transition: transform 300ms ease 0ms;
}

.slide-exit-done {
  transform: translate3d(-100%, 0, 0);
}
`},3287:function(n,e){e.Z=`import React, { useState } from 'react';
import { Button, Radio, RadioGroup, Stack } from '@bifrostui/react';
import './index.less';

const StackDemo = () => {
  const [stackState, setStackState] = useState({
    direction: '',
    alignItems: '',
    justifyContent: '',
    spacing: '',
    wrap: '',
  } as any);

  return (
    <Stack>
      <Stack
        style={{
          width: '150px',
          height: '150px',
        }}
        {...stackState}
      >
        <Button>\u6309\u94AE1</Button>
        <Button>\u6309\u94AE2</Button>
        <Button>\u6309\u94AE3</Button>
      </Stack>
      <div className="bui-stack-demo-options">
        <RadioGroup
          value={stackState.direction}
          onChange={(e, data) => {
            setStackState({
              ...stackState,
              direction: data.value,
            });
          }}
        >
          <div className="bui-stack-demo-options-title">direction</div>
          <Radio value="row"> row</Radio>
          <Radio value="row-reverse"> row-reverse</Radio>
          <Radio value="column">column</Radio>
          <Radio value="column-reverse">column-reverse</Radio>
        </RadioGroup>
        <RadioGroup
          value={stackState.justifyContent}
          onChange={(e, data) => {
            setStackState({
              ...stackState,
              justifyContent: data.value,
            });
          }}
        >
          <div className="bui-stack-demo-options-title"> justifyContent</div>
          <Radio value="flex-start"> flex-start</Radio>
          <Radio value="flex-end"> flex-end</Radio>
          <Radio value="center">center</Radio>
          <Radio value="space-between">space-between</Radio>
          <Radio value="space-around">space-around</Radio>
          <Radio value="space-evenly">space-evenly</Radio>
        </RadioGroup>
        <RadioGroup
          value={stackState.alignItems}
          onChange={(e, data) => {
            setStackState({
              ...stackState,
              alignItems: data.value,
            });
          }}
        >
          <div className="bui-stack-demo-options-title"> alignItems</div>
          <Radio value="flex-start"> flex-start</Radio>
          <Radio value="flex-end"> flex-end</Radio>
          <Radio value="center">center</Radio>
          <Radio value="stretch">stretch</Radio>
          <Radio value="baseline"> baseline</Radio>
        </RadioGroup>
        <RadioGroup
          value={stackState.flexWrap}
          onChange={(e, data) => {
            setStackState({
              ...stackState,
              flexWrap: data.value,
            });
          }}
        >
          <div className="bui-stack-demo-options-title"> flexWrap</div>
          <Radio value="wrap"> wrap</Radio>
          <Radio value="no-wrap"> no-wrap</Radio>
          <Radio value="wrap-reverse">wrap-reverse</Radio>
        </RadioGroup>
        <RadioGroup
          value={stackState.spacing}
          onChange={(e, data) => {
            setStackState({
              ...stackState,
              spacing: data.value,
            });
          }}
        >
          <div className="bui-stack-demo-options-title"> spacing</div>
          <Radio value="10px">10px</Radio>
          <Radio value="20px"> 20px</Radio>
          <Radio value="30px">30px</Radio>
          <Radio value="40px">40px</Radio>
          <Radio value="50px"> 50px</Radio>
        </RadioGroup>
      </div>
    </Stack>
  );
};

export default StackDemo;
`},58162:function(n,e){e.Z=`.bui-stack-demo-options {
  display: flex;
  column-gap: 30px;
  flex-wrap: wrap;

  &-title {
    font-weight: 500;
  }
}

@media all and (max-width: 570px) {
  .bui-stack-demo-options {
    display: flex;
    flex-direction: column;
    row-gap: 15px;
    flex-wrap: wrap;

    &-title {
      width: 100%;
      font-size: 16px;
    }

    .bui-radio-group {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
    }
  }
}
`},96088:function(n,e){e.Z=`import { Button, TransitionGroup, CSSTransition } from '@bifrostui/react';
import React, { useState } from 'react';
import './index.less';

interface Item {
  id: number;
  text: string;
}

const TransitionGroupDemo = () => {
  const [items, setItems] = useState<Item[]>([
    { id: 1, text: 'Item 1' },
    { id: 2, text: 'Item 2' },
    { id: 3, text: 'Item 3' },
  ]);

  const handleAddItem = () => {
    const id =
      items.length > 0 ? Math.max(...items.map((item) => item.id)) + 1 : 1;
    setItems((prev) => [...prev, { id, text: \`Item \${id}\` }]);
  };

  const handleRemoveItem = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div>
      <Button onClick={handleAddItem}>\u6DFB\u52A0\u9879\u76EE</Button>
      <TransitionGroup className="transition-group-container">
        {items.map((item) => (
          <CSSTransition
            key={item.id}
            unmountOnExit
            timeout={300}
            classNames="item"
          >
            <div className="item-container">
              <span>{item.text}</span>
              <Button
                size="small"
                color="danger"
                onClick={() => handleRemoveItem(item.id)}
              >
                \u5220\u9664
              </Button>
            </div>
          </CSSTransition>
        ))}
      </TransitionGroup>
    </div>
  );
};

export default TransitionGroupDemo;
`},82351:function(n,e){e.Z=`.transition-group-container {
  margin-top: 10px;

  .item-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    margin-bottom: 10px;
    background-color: #f5f5f5;
    border-radius: 4px;
  }

  .item-enter {
    opacity: 0;
    transform: translateX(-100%);
  }

  .item-enter-active {
    opacity: 1;
    transform: translateX(0);
    transition: all 300ms ease-in;
  }

  .item-exit {
    opacity: 1;
    transform: translateX(0);
  }

  .item-exit-active {
    opacity: 0;
    transform: translateX(-100%);
    transition: all 300ms ease-in;
  }

  .bui-btn {
    margin-bottom: 0;
  }
}
`},21766:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m54.42 76.118-2.219 5.088c-1.623 3.725-6.779 3.725-8.403 0l-2.218-5.088C37.623 67.045 30.5 59.822 21.61 55.87l-6.838-3.04c-3.696-1.643-3.696-7.02 0-8.663l6.455-2.869c9.119-4.053 16.37-11.544 20.258-20.925l2.279-5.499c1.588-3.832 6.884-3.832 8.471 0l2.28 5.499c3.887 9.38 11.14 16.872 20.258 20.925l6.454 2.87c3.697 1.643 3.697 7.02 0 8.663l-6.836 3.039c-8.89 3.952-16.015 11.175-19.97 20.248Z"/>',
  'AIStarFilledIcon',
);
`},13190:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M48 8c22.091 0 40 17.909 40 40S70.091 88 48 88 8 70.091 8 48 25.909 8 48 8Zm0 20a4 4 0 0 0-4 4v12H32a4 4 0 0 0 0 8h12v12a4 4 0 0 0 8 0V52h12a4 4 0 0 0 0-8H52V32a4 4 0 0 0-4-4Z"/>',
  'AddCircleFilledIcon',
);
`},17594:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 28a4 4 0 0 1 4 4v12h12a4 4 0 0 1 0 8H52v12a4 4 0 0 1-8 0V52H32a4 4 0 0 1 0-8h12V32a4 4 0 0 1 4-4Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M48 8c11.046 0 20.474 3.905 28.284 11.716C84.094 27.526 88 36.954 88 48s-3.905 20.474-11.716 28.284C68.474 84.094 59.046 88 48 88s-20.474-3.905-28.284-11.716C11.906 68.474 8 59.046 8 48s3.905-20.474 11.716-28.284C27.526 11.906 36.954 8 48 8Zm0 8c-8.837 0-16.378 3.125-22.627 9.373C19.125 31.621 16 39.163 16 48s3.125 16.379 9.373 22.627C31.621 76.875 39.163 80 48 80s16.379-3.125 22.627-9.373C76.875 64.379 80 56.837 80 48s-3.125-16.378-9.373-22.627C64.379 19.125 56.837 16 48 16Z"/>',
  'AddCircleOutlinedIcon',
);
`},20640:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M76.004 64a3.98 3.98 0 0 1 3.98 3.98v4.036h4.037a3.98 3.98 0 0 1 0 7.959h-4.038v4.046a3.98 3.98 0 0 1-7.959 0v-4.046H67.98a3.98 3.98 0 0 1 0-7.96h4.044V67.98a3.98 3.98 0 0 1 3.98-3.98Z"/><path d="M52.151 8c.054 0 7.602.025 10.859 6.886l.759 1.598h.178c.051 0 8.324.018 14.179 5.904 0 0 5.874 5.903 5.874 14.253v18.386c0 2.227-1.796 4.032-4.01 4.032-2.215 0-4.011-1.805-4.011-4.032V36.641c0-.055-.02-5.03-3.525-8.552-.043-.044-3.554-3.542-8.507-3.542h-2.709a4.009 4.009 0 0 1-3.619-2.295l-1.849-3.894s-1.089-2.295-3.619-2.296H39.847s-2.53.001-3.62 2.296l-1.848 3.894a4.01 4.01 0 0 1-3.62 2.295h-2.706s-4.984 0-8.508 3.543c-.035.035-3.524 3.567-3.524 8.552v27.2c0 .029.01 5.02 3.524 8.552 0 0 3.524 3.542 8.508 3.542l26.92.001c2.215 0 4.01 1.805 4.01 4.032 0 2.226-1.795 4.031-4.01 4.031h-26.92s-8.307 0-14.18-5.904C13.833 78.056 8 72.164 8 63.843V36.642s0-8.35 5.873-14.254c.024-.024 5.89-5.904 14.18-5.904h.177l.757-1.598C29.01 14.84 32.282 8 39.847 8H52.15Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M46 32c8.837 0 16 7.163 16 16s-7.163 16-16 16-16-7.163-16-16 7.163-16 16-16Zm0 8a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z"/>',
  'AddPhotoOutlinedIcon',
);
`},332:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M78.004 62a3.98 3.98 0 0 1 3.98 3.98v4.036h4.037a3.98 3.98 0 0 1 0 7.959h-4.038v4.046a3.98 3.98 0 0 1-7.959 0v-4.046H69.98a3.98 3.98 0 0 1 0-7.96h4.044V65.98a3.98 3.98 0 0 1 3.98-3.98Z"/><path d="M66 10c11.046 0 20 8.954 20 20v22a4 4 0 0 1-8 0V30c0-6.627-5.373-12-12-12H26c-6.627 0-12 5.373-12 12v32c0 6.627 5.373 12 12 12h31a4 4 0 0 1 0 8H26C14.954 82 6 73.046 6 62V30c0-11.046 8.954-20 20-20h40Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M43.491 32.002c2.228.081 4.164 1.125 4.217 1.154l9.723 5.328c1.94 1.064 3.142 2.86 3.163 2.891C61.992 43.483 62 45.972 62 45.998c0 2.48-1.379 4.581-1.406 4.623-1.195 1.8-3.13 2.872-3.163 2.89l-9.723 5.328c-1.944 1.065-4.184 1.155-4.217 1.156-2.628.096-4.908-1.149-4.922-1.156-2.272-1.245-3.502-3.443-3.515-3.467-1.05-1.89-1.054-4.027-1.054-4.047V40.67c0-2.126 1.034-4.01 1.054-4.045 1.224-2.205 3.494-3.457 3.515-3.469 2.285-1.252 4.922-1.154 4.922-1.154Zm.168 7.813a1.09 1.09 0 0 0-1.04 0 .98.98 0 0 0-.52.855v10.655c0 .353.198.68.52.856a1.09 1.09 0 0 0 1.04 0l9.722-5.326a.982.982 0 0 0 .52-.857.98.98 0 0 0-.52-.855l-9.722-5.328Z"/>',
  'AddVideoOutlinedIcon',
);
`},25718:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 11.655c19.977 0 36.17 16.112 36.17 35.987a35.9 35.9 0 0 1-11.246 26.08l5.798 8.038a3.93 3.93 0 0 1 .742 2.298c0 2.177-1.773 3.942-3.96 3.942a3.969 3.969 0 0 1-3.219-1.643l-5.67-7.86A36.314 36.314 0 0 1 48 83.63a36.31 36.31 0 0 1-18.614-5.131l-5.67 7.86A3.969 3.969 0 0 1 20.499 88c-2.188 0-3.962-1.765-3.962-3.942 0-.824.26-1.627.744-2.298l5.796-8.038a35.901 35.901 0 0 1-11.247-26.08c0-19.875 16.195-35.986 36.171-35.987Zm0 7.883c-15.6 0-28.247 12.583-28.248 28.104C19.752 63.163 32.4 75.746 48 75.746c15.6 0 28.248-12.583 28.248-28.104C76.248 32.121 63.6 19.538 48 19.538Zm0 7.955c2.188 0 3.963 1.765 3.963 3.942v15.332h10.1c2.188 0 3.963 1.765 3.963 3.941 0 2.177-1.775 3.942-3.963 3.942H49.586c-2.298 0-3.924-1.615-3.924-1.615-1.617-1.61-1.623-3.883-1.623-3.903V31.435c0-2.177 1.773-3.941 3.961-3.942ZM24.826 8.01c2.183.145 3.834 2.022 3.69 4.193a3.945 3.945 0 0 1-2.497 3.405s-5.038 1.982-8.589 8.383a3.967 3.967 0 0 1-3.732 2.027c-2.183-.145-3.835-2.024-3.69-4.195a3.928 3.928 0 0 1 .487-1.643c.016-.028 2.29-4.118 5.318-7.076 0 0 3.354-3.279 7.292-4.829a3.983 3.983 0 0 1 1.721-.265Zm46.35 0a3.98 3.98 0 0 1 1.718.265c3.94 1.55 7.295 4.829 7.295 4.829 3.038 2.969 5.318 7.076 5.318 7.076.28.506.445 1.067.484 1.643.146 2.172-1.506 4.05-3.69 4.195a3.967 3.967 0 0 1-3.731-2.027c-3.53-6.362-8.525-8.36-8.585-8.383a3.949 3.949 0 0 1-2.5-3.405 3.93 3.93 0 0 1 .972-2.857 3.97 3.97 0 0 1 2.719-1.336Z"/>',
  'AlarmClockOutlinedIcon',
);
`},94591:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M48 8C25.9 8 8 25.9 8 48s17.9 40 40 40 40-17.9 40-40S70.1 8 48 8Zm0 60c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4Zm4-16c0 2.2-1.8 4-4 4s-4-1.8-4-4V32c0-2.2 1.8-4 4-4s4 1.8 4 4v20Z"/>',
  'AlertCircleFilledIcon',
);
`},49547:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M76.284 19.716C68.474 11.906 59.046 8 48 8s-20.474 3.905-28.284 11.716C11.906 27.526 8 36.954 8 48s3.905 20.474 11.716 28.284C27.526 84.094 36.954 88 48 88s20.474-3.905 28.284-11.716C84.094 68.474 88 59.046 88 48s-3.905-20.474-11.716-28.284Zm-50.911 5.657C31.62 19.124 39.163 16 48 16s16.379 3.124 22.627 9.373C76.876 31.62 80 39.163 80 48s-3.124 16.379-9.373 22.627C64.38 76.876 56.837 80 48 80s-16.379-3.124-22.627-9.373C19.124 64.38 16 56.837 16 48s3.124-16.379 9.373-22.627ZM44 32a4 4 0 1 1 8 0v20a4 4 0 1 1-8 0V32Zm4 37.2a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Z"/>',
  'AlertCircleOutlinedIcon',
);
`},82010:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M34 50c6.627 0 12 5.373 12 12v10c0 6.627-5.373 12-12 12H24c-6.627 0-12-5.373-12-12V62c0-6.627 5.373-12 12-12h10Zm38 0c6.627 0 12 5.373 12 12v10c0 6.627-5.373 12-12 12H62c-6.627 0-12-5.373-12-12V62c0-6.627 5.373-12 12-12h10Zm-48 8a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4V62a4 4 0 0 0-4-4H24Zm38 0a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4V62a4 4 0 0 0-4-4H62ZM34 12c6.627 0 12 5.373 12 12v10c0 6.627-5.373 12-12 12H24c-6.627 0-12-5.373-12-12V24c0-6.627 5.373-12 12-12h10Zm38 0c6.627 0 12 5.373 12 12v10c0 6.627-5.373 12-12 12H62c-6.627 0-12-5.373-12-12V24c0-6.627 5.373-12 12-12h10Zm-48 8a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4V24a4 4 0 0 0-4-4H24Zm38 0a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4V24a4 4 0 0 0-4-4H62Z"/>',
  'AllOutlinedIcon',
);
`},48726:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M37.803 17.12c.036-.037 4.584-4.88 10.761-2.427.092.037 6.201 2.512 6.201 9.162v48.362c0 .043-.019 6.708-6.2 9.163 0 0-6.203 2.463-10.762-2.428L25.44 65.684h-5.694s-4.866.002-8.306-3.455c0 0-3.439-3.457-3.439-8.346V42.19c0-.026.008-4.899 3.44-8.346.013-.014 3.45-3.455 8.306-3.455h5.693L37.803 17.12Zm33.965 5.233a3.976 3.976 0 0 1 5.643 0 36.338 36.338 0 0 1 7.837 11.784 36.48 36.48 0 0 1 0 27.8 36.338 36.338 0 0 1-7.837 11.782 3.976 3.976 0 0 1-5.643 0 4.023 4.023 0 0 1 0-5.67 28.314 28.314 0 0 0 6.106-9.181 28.422 28.422 0 0 0 2.146-10.83c0-3.717-.73-7.399-2.146-10.833a28.312 28.312 0 0 0-6.106-9.182 4.023 4.023 0 0 1 0-5.67Zm-9.157 11.424a3.977 3.977 0 0 1 5.642 0 20.178 20.178 0 0 1 4.351 6.544 20.256 20.256 0 0 1 1.53 7.716 20.25 20.25 0 0 1-1.53 7.715 20.178 20.178 0 0 1-4.351 6.543 3.977 3.977 0 0 1-5.642 0 4.024 4.024 0 0 1 0-5.67 12.205 12.205 0 0 0 3.54-8.588 12.202 12.202 0 0 0-3.54-8.59 4.024 4.024 0 0 1 0-5.67Z"/>',
  'AnnounceFilledIcon',
);
`},47099:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M37.803 17.12c.036-.037 4.584-4.88 10.761-2.427.092.037 6.201 2.512 6.201 9.162v48.362c0 .043-.019 6.708-6.2 9.163 0 0-6.203 2.463-10.762-2.428L25.44 65.684h-5.694s-4.866.002-8.306-3.455c0 0-3.439-3.457-3.439-8.346V42.19c0-.026.008-4.899 3.44-8.346.013-.014 3.45-3.455 8.306-3.455h5.693L37.803 17.12Zm33.965 5.233a3.976 3.976 0 0 1 5.643 0 36.338 36.338 0 0 1 7.837 11.784 36.48 36.48 0 0 1 0 27.8 36.338 36.338 0 0 1-7.837 11.782 3.976 3.976 0 0 1-5.643 0 4.023 4.023 0 0 1 0-5.67 28.314 28.314 0 0 0 6.106-9.181 28.422 28.422 0 0 0 2.146-10.83c0-3.717-.73-7.399-2.146-10.833a28.312 28.312 0 0 0-6.106-9.182 4.023 4.023 0 0 1 0-5.67Zm-26.135-.209c-.014-.005-1.163-.455-2.01.454L28.896 38.4h-9.15s-3.772 0-3.772 3.789v11.693c0 .021.01 3.79 3.771 3.79h9.15l14.728 15.802c.007.008.856.912 2.01.454 0 0 1.158-.46 1.158-1.712V23.855c0-.018-.008-1.254-1.158-1.71ZM62.61 33.777a3.977 3.977 0 0 1 5.642 0 20.178 20.178 0 0 1 4.351 6.544 20.256 20.256 0 0 1 1.53 7.716 20.25 20.25 0 0 1-1.53 7.715 20.178 20.178 0 0 1-4.351 6.543 3.977 3.977 0 0 1-5.642 0 4.024 4.024 0 0 1 0-5.67 12.205 12.205 0 0 0 3.54-8.588 12.202 12.202 0 0 0-3.54-8.59 4.024 4.024 0 0 1 0-5.67Z"/>',
  'AnnounceOutlinedIcon',
);
`},2563:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M48 8a39.995 39.995 0 0 1 34.31 19.436 39.86 39.86 0 0 1 3.352 7.088 40.035 40.035 0 0 1 2.29 15.439 39.922 39.922 0 0 1-1.674 9.648 40.035 40.035 0 0 1-6.15 12.217 39.998 39.998 0 0 1-43.74 14.45 40.035 40.035 0 0 1-12.216-6.15 39.998 39.998 0 0 1-14.45-43.74 40.07 40.07 0 0 1 3.969-8.952 39.93 39.93 0 0 1 7.447-9.074 39.92 39.92 0 0 1 8.006-5.639 40.023 40.023 0 0 1 16.893-4.675A39.995 39.995 0 0 1 48 8Zm4 22a3.978 3.978 0 0 0-.473-1.885A4.005 4.005 0 0 0 48 26a3.978 3.978 0 0 0-1.885.472A4.005 4.005 0 0 0 44 30L44 57.46l-5.44-4.533c-.359-.3-.759-.528-1.199-.687a3.968 3.968 0 0 0-2.141-.162 4.012 4.012 0 0 0-2.311 1.385 4.015 4.015 0 0 0-.889 2.145 3.978 3.978 0 0 0 .358 2.088 3.989 3.989 0 0 0 1.062 1.376l11.231 9.36c.143.12.289.23.438.331A3.99 3.99 0 0 0 48 70a3.99 3.99 0 0 0 2.891-1.236 5.6 5.6 0 0 0 .438-.33l11.232-9.36a3.993 3.993 0 0 0 1.343-2.204 3.987 3.987 0 0 0-.377-2.754A4.005 4.005 0 0 0 60 52c-.468 0-.922.08-1.361.239-.44.159-.84.388-1.2.688L52 57.46V30Z"/>',
  'ArrowDownCircleFilledIcon',
);
`},74110:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 26.001a4.022 4.022 0 0 0-2.222.674A4.005 4.005 0 0 0 44 30v27.46l-5.44-4.532a3.97 3.97 0 0 0-1.199-.688 3.97 3.97 0 0 0-2.141-.162A3.988 3.988 0 0 0 32 56a3.988 3.988 0 0 0 1.439 3.073l11.23 9.36c.144.119.29.23.438.33A3.994 3.994 0 0 0 48 70a3.992 3.992 0 0 0 2.89-1.235c.15-.102.296-.212.44-.331l11.23-9.36a3.989 3.989 0 0 0 1.343-2.204 3.989 3.989 0 0 0-.578-3.09 4.005 4.005 0 0 0-5.886-.851L52 57.46 51.999 30A4 4 0 0 0 48 26.001Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M48 8c-11.046 0-20.474 3.905-28.284 11.716C11.906 27.526 8 36.954 8 48s3.905 20.474 11.716 28.284C27.526 84.094 36.954 88 48 88s20.474-3.905 28.284-11.716C84.094 68.474 88 59.046 88 48s-3.905-20.474-11.716-28.284C68.474 11.906 59.046 8 48 8Zm0 8c8.837 0 16.379 3.125 22.627 9.373C76.875 31.621 80 39.163 80 48s-3.125 16.38-9.373 22.628C64.379 76.876 56.837 80 48 80s-16.38-3.124-22.628-9.372C19.124 64.379 16 56.837 16 48c0-8.836 3.124-16.379 9.372-22.627C31.62 19.125 39.163 16 48 16Z"/>',
  'ArrowDownCircleOutlinedIcon',
);
`},12346:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M52.422 64.607c4.098-2.866 8.41-6.674 12.937-11.426a121.258 121.258 0 0 0 7.915-9.16h.002a8.206 8.206 0 0 0 1.65-3.952 8.309 8.309 0 0 0-.551-4.266 8.037 8.037 0 0 0-2.598-3.367 7.682 7.682 0 0 0-3.906-1.512 219.765 219.765 0 0 0-39.722-.048 7.68 7.68 0 0 0-3.915 1.506 8.035 8.035 0 0 0-2.606 3.37 8.307 8.307 0 0 0-.554 4.273 8.204 8.204 0 0 0 1.656 3.958c2.776 3.553 5.392 6.62 7.85 9.2 3.73 3.914 8.02 7.678 12.87 11.29a7.666 7.666 0 0 0 4.465 1.526 7.654 7.654 0 0 0 4.507-1.39v-.002Z"/>',
  'ArrowDownFilledIcon',
);
`},32760:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M25.77 33.138a4.004 4.004 0 0 0-1.277-.843 3.93 3.93 0 0 0-4.03.632 4.017 4.017 0 0 0-.789.888 4.112 4.112 0 0 0-.655 1.868 4.146 4.146 0 0 0 1.21 3.346l23.826 23.35C45.157 63.46 46.472 64 48 64s2.843-.54 3.945-1.62L75.77 39.03a4.048 4.048 0 0 0 .91-1.345 4.148 4.148 0 0 0 .148-2.787 4.151 4.151 0 0 0-.736-1.405 4.058 4.058 0 0 0-1.206-1.01 4.004 4.004 0 0 0-1.106-.405A3.977 3.977 0 0 0 73 32a3.909 3.909 0 0 0-1.493.295 3.968 3.968 0 0 0-1.277.843L48 54.925 25.77 33.138Z"/>',
  'ArrowDownOutlinedIcon',
);
`},30471:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M88 48a40.02 40.02 0 0 0-5.69-20.564 39.93 39.93 0 0 0-7.448-9.074 39.92 39.92 0 0 0-8.006-5.639 40.023 40.023 0 0 0-16.893-4.675 40.007 40.007 0 0 0-31.601 13.09 39.92 39.92 0 0 0-5.639 8.006 40.132 40.132 0 0 0-3 7.245 40.014 40.014 0 0 0 0 23.222 40.07 40.07 0 0 0 3.968 8.953 39.93 39.93 0 0 0 7.447 9.074 39.92 39.92 0 0 0 8.006 5.639 40.132 40.132 0 0 0 7.245 3 40.1 40.1 0 0 0 7.69 1.53 39.93 39.93 0 0 0 9.79-.24 40.043 40.043 0 0 0 12.987-4.29 39.97 39.97 0 0 0 10.782-8.415 39.92 39.92 0 0 0 5.639-8.006 40.023 40.023 0 0 0 4.675-16.893A40.02 40.02 0 0 0 88 48Zm-22-4a3.978 3.978 0 0 1 1.885.473A4.005 4.005 0 0 1 70 48a3.978 3.978 0 0 1-.472 1.885A4.005 4.005 0 0 1 66 52L38.54 52l4.533 5.44c.3.359.528.759.687 1.199a3.968 3.968 0 0 1 .162 2.141 4.012 4.012 0 0 1-1.385 2.311 4.015 4.015 0 0 1-2.145.889 3.978 3.978 0 0 1-2.088-.358 3.989 3.989 0 0 1-1.376-1.062l-9.36-11.231a5.626 5.626 0 0 1-.331-.438A3.99 3.99 0 0 1 26 48a3.99 3.99 0 0 1 1.236-2.891 5.6 5.6 0 0 1 .33-.438l9.36-11.232a3.993 3.993 0 0 1 2.204-1.343 3.987 3.987 0 0 1 2.754.377A4.005 4.005 0 0 1 44 36c0 .468-.08.922-.239 1.361-.159.44-.388.84-.688 1.2L38.54 44H66Z"/>',
  'ArrowLeftCircleFilledIcon',
);
`},48607:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M69.999 48a4.022 4.022 0 0 1-.674 2.222A4.005 4.005 0 0 1 66 52H38.54l4.532 5.44c.3.36.529.76.688 1.199a3.97 3.97 0 0 1 .162 2.141A3.988 3.988 0 0 1 40 64a3.988 3.988 0 0 1-3.073-1.439l-9.36-11.23a5.61 5.61 0 0 1-.33-.438A3.994 3.994 0 0 1 26 48a3.992 3.992 0 0 1 1.235-2.89c.102-.15.212-.296.331-.44l9.36-11.23a3.989 3.989 0 0 1 2.204-1.343 3.989 3.989 0 0 1 3.09.578 4.005 4.005 0 0 1 .851 5.886L38.54 44l27.46.001A4 4 0 0 1 69.999 48Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M88 48c0 11.046-3.905 20.474-11.716 28.284C68.474 84.094 59.046 88 48 88s-20.474-3.905-28.284-11.716C11.906 68.474 8 59.046 8 48s3.905-20.474 11.716-28.284C27.526 11.906 36.954 8 48 8s20.474 3.905 28.284 11.716C84.094 27.526 88 36.954 88 48Zm-8 0c0-8.837-3.125-16.379-9.373-22.627C64.379 19.125 56.837 16 48 16s-16.38 3.125-22.628 9.373C19.124 31.621 16 39.163 16 48s3.124 16.38 9.372 22.628C31.62 76.876 39.163 80 48 80c8.836 0 16.379-3.124 22.627-9.372C76.875 64.379 80 56.837 80 48Z"/>',
  'ArrowLeftCircleOutlinedIcon',
);
`},74771:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M31.393 52.422c2.866 4.098 6.674 8.41 11.426 12.937a121.258 121.258 0 0 0 9.16 7.915v.002a8.206 8.206 0 0 0 3.952 1.65 8.309 8.309 0 0 0 4.266-.551 8.037 8.037 0 0 0 3.367-2.598 7.682 7.682 0 0 0 1.512-3.906 219.765 219.765 0 0 0 .048-39.722 7.68 7.68 0 0 0-1.505-3.915 8.035 8.035 0 0 0-3.37-2.606 8.307 8.307 0 0 0-4.274-.554 8.204 8.204 0 0 0-3.958 1.656c-3.553 2.776-6.62 5.392-9.2 7.85-3.914 3.73-7.678 8.02-11.29 12.87a7.666 7.666 0 0 0-1.526 4.465 7.654 7.654 0 0 0 1.39 4.507h.002Z"/>',
  'ArrowLeftFilledIcon',
);
`},25587:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M62.862 70.23a4.004 4.004 0 0 1 .843 1.277 3.93 3.93 0 0 1-.632 4.03 4.017 4.017 0 0 1-.888.789 4.112 4.112 0 0 1-1.868.655 4.146 4.146 0 0 1-3.346-1.21L33.62 51.944C32.54 50.843 32 49.528 32 48s.54-2.843 1.62-3.945L56.97 20.23a4.048 4.048 0 0 1 1.345-.91 4.148 4.148 0 0 1 2.787-.148 4.151 4.151 0 0 1 1.405.736 4.058 4.058 0 0 1 1.01 1.206 4.004 4.004 0 0 1 .405 1.106A3.977 3.977 0 0 1 64 23a3.909 3.909 0 0 1-.295 1.493 3.968 3.968 0 0 1-.843 1.277L41.075 48l21.787 22.23Z"/>',
  'ArrowLeftOutlinedIcon',
);
`},65976:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M8 48a39.995 39.995 0 0 1 19.436-34.31 39.86 39.86 0 0 1 7.088-3.352 40.07 40.07 0 0 1 11.513-2.29 40.007 40.007 0 0 1 31.601 13.09 39.92 39.92 0 0 1 5.639 8.006 40.132 40.132 0 0 1 3 7.245 40.1 40.1 0 0 1 1.53 7.69 39.93 39.93 0 0 1-.24 9.79 40.043 40.043 0 0 1-4.29 12.987 39.97 39.97 0 0 1-8.415 10.782 39.92 39.92 0 0 1-8.006 5.639 40.132 40.132 0 0 1-7.245 3 40.1 40.1 0 0 1-7.69 1.53 39.93 39.93 0 0 1-9.79-.24 40.043 40.043 0 0 1-12.987-4.29 39.97 39.97 0 0 1-10.782-8.415 39.92 39.92 0 0 1-5.639-8.006 40.023 40.023 0 0 1-4.675-16.893A39.995 39.995 0 0 1 8 48Zm22-4a3.978 3.978 0 0 0-1.885.473A4.005 4.005 0 0 0 26 48a3.978 3.978 0 0 0 .472 1.885A4.005 4.005 0 0 0 30 52L57.46 52l-4.533 5.44c-.3.359-.528.759-.687 1.199a3.968 3.968 0 0 0-.162 2.141 4.012 4.012 0 0 0 1.385 2.311 4.015 4.015 0 0 0 2.145.889 3.978 3.978 0 0 0 2.088-.358 3.989 3.989 0 0 0 1.376-1.062l9.36-11.231c.12-.143.23-.289.331-.438A3.99 3.99 0 0 0 70 48a3.99 3.99 0 0 0-1.236-2.891 5.6 5.6 0 0 0-.33-.438l-9.36-11.232a3.993 3.993 0 0 0-2.204-1.343 3.987 3.987 0 0 0-2.754.377A4.005 4.005 0 0 0 52 36c0 .468.08.922.239 1.361.159.44.388.84.688 1.2L57.46 44H30Z"/>',
  'ArrowRightCircleFilledIcon',
);
`},18415:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M26.001 48a4.022 4.022 0 0 1 .674-2.222A4.005 4.005 0 0 1 30 44h27.46l-4.532-5.44a3.97 3.97 0 0 1-.688-1.199 3.97 3.97 0 0 1-.162-2.141A3.988 3.988 0 0 1 56 32a3.988 3.988 0 0 1 3.073 1.439l9.36 11.23c.119.144.23.29.33.438A3.994 3.994 0 0 1 70 48a3.992 3.992 0 0 1-1.235 2.89c-.102.15-.212.296-.331.44l-9.36 11.23a3.989 3.989 0 0 1-2.204 1.343 3.989 3.989 0 0 1-3.09-.578 4.005 4.005 0 0 1-.851-5.886L57.46 52 30 51.999A4 4 0 0 1 26.001 48Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M8 48c0-11.046 3.905-20.474 11.716-28.284C27.526 11.906 36.954 8 48 8s20.474 3.905 28.284 11.716C84.094 27.526 88 36.954 88 48s-3.905 20.474-11.716 28.284C68.474 84.094 59.046 88 48 88s-20.474-3.905-28.284-11.716C11.906 68.474 8 59.046 8 48Zm8 0c0 8.837 3.125 16.379 9.373 22.627C31.621 76.875 39.163 80 48 80s16.38-3.125 22.628-9.373C76.876 64.379 80 56.837 80 48s-3.124-16.38-9.372-22.628C64.379 19.124 56.837 16 48 16c-8.836 0-16.379 3.124-22.627 9.372C19.125 31.62 16 39.163 16 48Z"/>',
  'ArrowRightCircleOutlinedIcon',
);
`},51645:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M64.607 52.422c-2.866 4.098-6.674 8.41-11.426 12.937a121.258 121.258 0 0 1-9.16 7.915v.002a8.206 8.206 0 0 1-3.952 1.65 8.309 8.309 0 0 1-4.266-.551 8.037 8.037 0 0 1-3.367-2.598 7.682 7.682 0 0 1-1.512-3.906 219.765 219.765 0 0 1-.048-39.722 7.68 7.68 0 0 1 1.506-3.915 8.035 8.035 0 0 1 3.37-2.606 8.307 8.307 0 0 1 4.273-.554 8.204 8.204 0 0 1 3.958 1.656c3.553 2.776 6.62 5.392 9.2 7.85 3.914 3.73 7.678 8.02 11.29 12.87a7.666 7.666 0 0 1 1.526 4.465 7.654 7.654 0 0 1-1.39 4.507h-.002Z"/>',
  'ArrowRightFilledIcon',
);
`},18250:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M33.138 70.23a4.004 4.004 0 0 0-.843 1.277 3.93 3.93 0 0 0 .632 4.03 4.017 4.017 0 0 0 .888.789 4.112 4.112 0 0 0 1.868.655 4.146 4.146 0 0 0 3.346-1.21l23.35-23.826C63.46 50.843 64 49.528 64 48s-.54-2.843-1.62-3.945L39.03 20.23a4.048 4.048 0 0 0-1.345-.91 4.148 4.148 0 0 0-2.787-.148 4.151 4.151 0 0 0-1.405.736 4.058 4.058 0 0 0-1.01 1.206 4.004 4.004 0 0 0-.405 1.106A3.977 3.977 0 0 0 32 23a3.909 3.909 0 0 0 .295 1.493 3.968 3.968 0 0 0 .843 1.277L54.925 48 33.138 70.23Z"/>',
  'ArrowRightOutlinedIcon',
);
`},5382:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M74.054 18.001c.047 0 .094.002.141.004h.01a4 4 0 0 1 3.773 3.586c.001.006 0 .013.002.02l.007.1c.002.028.006.055.007.083.004.068.006.137.006.206v52a4 4 0 0 1-8 0V31.665L25.838 75.827a4.006 4.006 0 1 1-5.665-5.666L64.335 26H22a4 4 0 0 1 0-8h52l.054.001Z"/>',
  'ArrowTROutlinedIcon',
);
`},93503:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M48 88a40.02 40.02 0 0 0 20.564-5.69 39.93 39.93 0 0 0 9.074-7.448 39.92 39.92 0 0 0 5.639-8.006 40.023 40.023 0 0 0 4.675-16.893 40.02 40.02 0 0 0-3.792-19.065A40.023 40.023 0 0 0 70.223 14.74a39.93 39.93 0 0 0-8.747-4.403 40.07 40.07 0 0 0-11.513-2.29 39.995 39.995 0 0 0-35.222 17.73 39.93 39.93 0 0 0-4.403 8.746 40.07 40.07 0 0 0-2.29 11.513 39.995 39.995 0 0 0 17.73 35.222 39.93 39.93 0 0 0 8.746 4.403A40.035 40.035 0 0 0 48 88Zm4-22a3.978 3.978 0 0 1-.473 1.885A4.005 4.005 0 0 1 48 70a3.978 3.978 0 0 1-1.885-.472A4.005 4.005 0 0 1 44 66L44 38.54l-5.44 4.533c-.359.3-.759.528-1.199.687a3.968 3.968 0 0 1-2.141.162 4.012 4.012 0 0 1-2.311-1.385 4.015 4.015 0 0 1-.889-2.145 3.978 3.978 0 0 1 .358-2.088 3.989 3.989 0 0 1 1.062-1.376l11.231-9.36c.143-.12.289-.23.438-.331A3.99 3.99 0 0 1 48 26a3.99 3.99 0 0 1 2.891 1.236 5.6 5.6 0 0 1 .438.33l11.232 9.36a3.993 3.993 0 0 1 1.343 2.204 3.987 3.987 0 0 1-.377 2.754A4.005 4.005 0 0 1 60 44c-.468 0-.922-.08-1.361-.239-.44-.159-.84-.388-1.2-.688L52 38.54V66Z"/>',
  'ArrowUpCircleFilledIcon',
);
`},60346:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 69.999a4.022 4.022 0 0 1-2.222-.674A4.005 4.005 0 0 1 44 66V38.54l-5.44 4.532c-.36.3-.76.529-1.199.688a3.97 3.97 0 0 1-2.141.162A3.988 3.988 0 0 1 32 40a3.988 3.988 0 0 1 1.439-3.073l11.23-9.36a5.61 5.61 0 0 1 .438-.33A3.994 3.994 0 0 1 48 26a3.992 3.992 0 0 1 2.89 1.235c.15.102.296.212.44.331l11.23 9.36a3.989 3.989 0 0 1 1.343 2.204 3.989 3.989 0 0 1-.578 3.09 4.005 4.005 0 0 1-5.886.851L52 38.54 51.999 66A4 4 0 0 1 48 69.999Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M48 88c-11.046 0-20.474-3.905-28.284-11.716C11.906 68.474 8 59.046 8 48s3.905-20.474 11.716-28.284C27.526 11.906 36.954 8 48 8s20.474 3.905 28.284 11.716C84.094 27.526 88 36.954 88 48s-3.905 20.474-11.716 28.284C68.474 84.094 59.046 88 48 88Zm0-8c8.837 0 16.379-3.125 22.627-9.373C76.875 64.379 80 56.837 80 48s-3.125-16.38-9.373-22.628C64.379 19.124 56.837 16 48 16s-16.38 3.124-22.628 9.372C19.124 31.62 16 39.163 16 48c0 8.836 3.124 16.379 9.372 22.627C31.62 76.875 39.163 80 48 80Z"/>',
  'ArrowUpCircleOutlinedIcon',
);
`},99785:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M52.422 31.393c4.098 2.866 8.41 6.674 12.937 11.426a121.258 121.258 0 0 1 7.915 9.16h.002a8.206 8.206 0 0 1 1.65 3.952 8.309 8.309 0 0 1-.551 4.266 8.037 8.037 0 0 1-2.598 3.367 7.682 7.682 0 0 1-3.906 1.512 219.765 219.765 0 0 1-39.722.048 7.68 7.68 0 0 1-3.915-1.505 8.035 8.035 0 0 1-2.606-3.37 8.307 8.307 0 0 1-.554-4.274 8.204 8.204 0 0 1 1.656-3.958c2.776-3.553 5.392-6.62 7.85-9.2 3.73-3.914 8.02-7.678 12.87-11.29a7.666 7.666 0 0 1 4.465-1.526 7.654 7.654 0 0 1 4.507 1.39v.002Z"/>',
  'ArrowUpFilledIcon',
);
`},83457:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M25.77 62.862a4.004 4.004 0 0 1-1.277.843 3.93 3.93 0 0 1-4.03-.632 4.017 4.017 0 0 1-.789-.888 4.112 4.112 0 0 1-.655-1.868 4.146 4.146 0 0 1 1.21-3.346l23.826-23.35C45.157 32.54 46.472 32 48 32s2.843.54 3.945 1.62L75.77 56.97a4.048 4.048 0 0 1 .91 1.345 4.148 4.148 0 0 1 .148 2.787 4.151 4.151 0 0 1-.736 1.405 4.058 4.058 0 0 1-1.206 1.01 4.004 4.004 0 0 1-1.106.405A3.977 3.977 0 0 1 73 64a3.909 3.909 0 0 1-1.493-.295 3.968 3.968 0 0 1-1.277-.843L48 41.075 25.77 62.862Z"/>',
  'ArrowUpOutlinedIcon',
);
`},49177:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M40.322 58a4 4 0 0 1 0 8H27.4a4 4 0 0 1 0-8h12.922Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M68 14c8.284 0 14.143 5.857 14.143 5.857C87.999 25.714 88 33.995 88 34v28c0 8.284-5.857 14.143-5.857 14.143C76.287 81.998 68.007 82 68 82H28c-8.282 0-14.139-5.854-14.143-5.857C8.002 70.287 8 62.007 8 62V34c0-8.283 5.857-14.143 5.857-14.143C19.713 14.002 27.994 14 28 14h40ZM16 62c0 4.97 3.516 8.484 3.516 8.484C23.029 73.998 28 74 28 74h40c4.97 0 8.484-3.516 8.484-3.516C80 66.97 80 62 80 62V44.973H16V62Zm12-40c-.005 0-4.971.003-8.484 3.516 0 0-3.516 3.515-3.516 8.484v2.973h64V34s-.002-4.97-3.516-8.484c0 0-3.513-3.516-8.484-3.516H28Z"/>',
  'BankCardOutlinedIcon',
);
`},55690:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M33.664 10a3.983 3.983 0 0 0-3.98 3.986v3.458c-5.402.051-10.02 1.996-13.855 5.836C11.943 27.172 10 31.87 10 37.373V66.07c0 5.503 1.943 10.2 5.83 14.093C19.715 84.053 24.406 86 29.902 86h36.194c5.496 0 10.187-1.946 14.074-5.838C84.057 76.271 86 71.573 86 66.07V37.373c0-5.504-1.943-10.201-5.83-14.093-3.834-3.84-8.452-5.785-13.853-5.836v-3.458A3.983 3.983 0 0 0 62.337 10a3.983 3.983 0 0 0-3.981 3.986v3.457H37.644v-3.457A3.983 3.983 0 0 0 33.664 10Zm-3.98 15.416v2.521a3.983 3.983 0 0 0 3.98 3.986 3.983 3.983 0 0 0 3.98-3.986v-2.522h20.712v2.522a3.983 3.983 0 0 0 3.98 3.986 3.983 3.983 0 0 0 3.98-3.986v-2.52c3.204.05 5.945 1.217 8.225 3.5 2.332 2.335 3.498 5.154 3.498 8.456v1.392H17.96v-1.392c0-3.302 1.166-6.12 3.498-8.456 2.28-2.283 5.021-3.45 8.224-3.5ZM17.96 46.736V66.07c0 3.302 1.166 6.12 3.498 8.455 2.332 2.335 5.146 3.503 8.444 3.503h36.194c3.298 0 6.113-1.168 8.444-3.503 2.332-2.335 3.498-5.153 3.498-8.455V46.737H17.96Zm34.123 8.578H32.435a3.983 3.983 0 0 0-3.98 3.986 3.983 3.983 0 0 0 3.98 3.986h19.649a3.983 3.983 0 0 0 3.98-3.986 3.983 3.983 0 0 0-3.98-3.986Z"/>',
  'CalendarOutlinedIcon',
);
`},49007:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M48 34c8.837 0 16 7.163 16 16s-7.163 16-16 16-16-7.163-16-16 7.163-16 16-16Zm0 8a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M54.151 10c5.06 0 8.68 2.295 10.86 6.886l.758 1.598h.178c5.538 0 10.264 1.968 14.18 5.904C84.043 28.324 86 33.075 86 38.642v27.2c0 5.567-1.958 10.318-5.873 14.254C76.211 84.032 71.485 86 65.947 86H30.053c-5.538 0-10.264-1.968-14.18-5.904C11.958 76.16 10 71.409 10 65.843V38.642c0-5.567 1.957-10.318 5.873-14.254 3.916-3.936 8.642-5.904 14.18-5.904h.177l.757-1.598c2.18-4.59 5.8-6.886 10.86-6.886H54.15Zm-12.304 8.063c-1.687 0-2.893.765-3.62 2.295l-1.303 2.747c-1.09 2.295-2.9 3.442-5.43 3.442h-1.441c-3.323 0-6.159 1.181-8.508 3.543-2.35 2.361-3.524 5.212-3.524 8.552v27.2c0 3.34 1.175 6.191 3.524 8.552 2.35 2.362 5.185 3.543 8.508 3.543h35.894c3.323 0 6.159-1.181 8.508-3.543 2.35-2.361 3.523-5.212 3.523-8.551V38.642c0-3.34-1.174-6.19-3.523-8.552-2.35-2.362-5.185-3.543-8.508-3.543h-1.443c-2.53 0-4.34-1.147-5.43-3.442l-1.302-2.747c-.727-1.53-1.934-2.296-3.62-2.296H41.846Z"/>',
  'CameraOutlinedIcon',
);
`},11556:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M80 64H26.383l9.984 9.033A4 4 0 1 1 31 78.966l-17.685-16A4 4 0 0 1 16 56h64a4 4 0 0 1 0 8ZM12 36a4 4 0 0 0 4 4h64a4 4 0 0 0 2.684-6.966l-17.685-16a4 4 0 1 0-5.367 5.932L69.617 32H16a4 4 0 0 0-4 4Z"/>',
  'ChangeOutlinedIcon',
);
`},28925:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c11 0 20.4 4 28.2 11.8C84 27.6 88 37 88 48s-4 20.4-11.8 28.2C68.4 84 59 88 48 88s-20.4-4-28.2-11.8C12 68.4 8 59 8 48s4-20.4 11.8-28.2C27.6 12 37 8 48 8Zm9.6 26.4h-.8c-.2 0-.6.2-.8.2s-.4.2-.6.4c-.2.2-.4.4-.6.4l-6.8 7-6.6-6.6c-.2-.2-.4-.4-.6-.4-.2-.2-.4-.2-.6-.4s-.4-.2-.8-.2h-2q-.2 0-.4.2c-.2 0-.2.2-.4.2s-.2.2-.4.2-.2.2-.4.2-.2.2-.2.2l-.2.2c0 .2-.2.2-.2.4s-.2.2-.2.4-.2.2-.2.4 0 .2-.2.4v2c0 .2.2.6.2.8.2.2.2.4.4.6s.4.4.4.6l6.6 6.6-6.6 6.6c-.2.2-.4.4-.4.6-.2.2-.2.4-.4.6s-.2.4-.2.8v2q0 .2.2.4c0 .2.2.2.2.4s.2.2.2.4.2.2.2.4.2.2.2.2l.2.2c.2 0 .2.2.4.2s.2.2.4.2.2.2.4.2.2 0 .4.2h2c.2 0 .6-.2.8-.2.2-.2.4-.2.6-.4s.4-.4.6-.4L48 54l6.6 6.6c.2.2.4.4.6.4.2.2.4.2.6.4.2.2.4.2.8.2h2q.2 0 .4-.2c.2 0 .2-.2.4-.2s.2-.2.4-.2.2-.2.4-.2.2-.2.2-.2l.2-.2c0-.2.2-.2.2-.4s.2-.2.2-.4.2-.2.2-.4 0-.2.2-.4v-2c0-.2-.2-.6-.2-.8-.2-.2-.2-.4-.4-.6-.2-.2-.4-.4-.4-.6L53.6 48l6.6-6.6c.2-.2.4-.4.4-.6.2-.2.2-.4.4-.6s.2-.4.2-.8v-2q0-.2-.2-.4c0-.2-.2-.2-.2-.4s-.2-.2-.2-.4-.2-.2-.2-.4-.2-.2-.2-.2l-.2-.2c-.2 0-.2-.2-.4-.2s-.2-.2-.4-.2-.2-.2-.4-.2-.2 0-.4-.2h-.8c.2 0 0-.2 0-.2Z" style="fill-rule:evenodd"/>',
  'CloseCircleFilledIcon',
);
`},5682:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<defs><clipPath id="a"><path style="fill:none" d="M0 0h96v96H0z"/></clipPath><mask id="b" data-name="mask" x="0" y="0" width="96" height="96" maskUnits="userSpaceOnUse"><path d="M96 0H0v96h96V0Z" style="fill:#fff" data-name="mask0 18 205"/></mask></defs><g style="clip-path:url(#a)"><g style="mask:url(#b)"><path d="M48 8c11 0 20.4 4 28.2 11.8C84 27.6 88 37 88 48s-4 20.4-11.8 28.2C68.4 84 59 88 48 88s-20.4-4-28.2-11.8C12 68.4 8 59 8 48s4-20.4 11.8-28.2C27.6 12 37 8 48 8Zm0 8c-8.8 0-16.4 3.2-22.6 9.4C19.2 31.6 16 39.2 16 48s3.2 16.4 9.4 22.6C31.6 76.8 39.2 80 48 80s16.4-3.2 22.6-9.4C76.8 64.4 80 56.8 80 48s-3.2-16.4-9.4-22.6C64.4 19.2 56.8 16 48 16Zm9.6 18.4h1.2q.2 0 .4.2c.2 0 .2.2.4.2s.2.2.4.2.2.2.4.2.2.2.2.2l.2.2c0 .2.2.2.2.4s.2.2.2.4.2.2.2.4 0 .2.2.4v2c0 .2-.2.6-.2.8-.2.2-.2.4-.4.6-.2.2-.4.4-.4.6l-7 6.8 6.6 6.6c.2.2.4.4.4.6.2.2.2.4.4.6s.2.4.2.8v2q0 .2-.2.4c0 .2-.2.2-.2.4s-.2.2-.2.4-.2.2-.2.4-.2.2-.2.2l-.2.2c-.2 0-.2.2-.4.2s-.2.2-.4.2-.2.2-.4.2-.2 0-.4.2h-2c-.2 0-.6-.2-.8-.2-.2-.2-.4-.2-.6-.4s-.4-.4-.6-.4L48 53.6l-6.6 6.6c-.2.2-.4.4-.6.4-.2.2-.4.2-.6.4s-.4.2-.8.2h-2q-.2 0-.4-.2c-.2 0-.2-.2-.4-.2s-.2-.2-.4-.2-.2-.2-.4-.2-.2-.2-.2-.2l-.2-.2c0-.2-.2-.2-.2-.4s-.2-.2-.2-.4-.2-.2-.2-.4 0-.2-.2-.4v-2c0-.2.2-.6.2-.8s.2-.4.4-.6.4-.4.4-.6l6.6-6.6-6.6-6.6c-.2-.2-.4-.4-.4-.6-.2-.2-.2-.4-.4-.6s-.2-.4-.2-.8v-2q0-.2.2-.4c0-.2.2-.2.2-.4s.2-.2.2-.4.2-.2.2-.4.2-.2.2-.2l.2-.2c.2 0 .2-.2.4-.2s.2-.2.4-.2.2-.2.4-.2.2 0 .4-.2h2c.2 0 .6.2.8.2.2.2.4.2.6.4s.4.4.6.4L48 42l6.6-6.6c.2-.2.4-.4.6-.4.2-.2.4-.2.6-.4.2-.2.4-.2.8-.2.4.2.6 0 1 0Z" style="fill-rule:evenodd"/></g></g>',
  'CloseCircleOutlinedIcon',
);
`},19855:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m53.6 48 21.2 21.2c1.6 1.6 1.6 4.1 0 5.6-1.6 1.6-4.1 1.6-5.6 0L48 53.6 26.8 74.8c-1.6 1.6-4.1 1.6-5.6 0-1.6-1.6-1.6-4.1 0-5.6L42.4 48 21.2 26.8c-1.6-1.6-1.6-4.1 0-5.6s4.1-1.6 5.6 0L48 42.4l21.2-21.2c1.6-1.6 4.1-1.6 5.6 0 1.6 1.6 1.6 4.1 0 5.6L53.6 48Z"/>',
  'CloseOutlinedIcon',
);
`},11561:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M48 11c10.217 0 18.938 3.612 26.163 10.837C81.388 29.062 85 37.783 85 48s-3.612 18.938-10.837 26.163C66.938 81.388 58.217 85 48 85H22.224c-2.855 0-4.922-1.271-6.203-3.813-1.246-2.474-1.083-4.864.489-7.17l2.257-3.31C13.589 64.154 11 56.586 11 48c0-10.217 3.612-18.938 10.837-26.163C29.062 14.612 37.783 11 48 11ZM32.73 43.6c-2.463 0-4.467 1.97-4.467 4.397 0 2.326 1.832 4.232 4.147 4.394l.32.01c2.463 0 4.466-1.973 4.466-4.404 0-2.426-2.004-4.397-4.466-4.397Zm15.27 0c-2.463 0-4.467 1.97-4.467 4.397 0 2.326 1.833 4.232 4.149 4.394l.318.01c2.464 0 4.467-1.973 4.467-4.404 0-2.426-2.004-4.397-4.467-4.397Zm15.27 0c-2.462 0-4.466 1.97-4.466 4.397 0 2.326 1.833 4.232 4.148 4.394l.319.01c2.463 0 4.466-1.973 4.466-4.404 0-2.426-2.004-4.397-4.466-4.397Z"/>',
  'CommentFilledIcon',
);
`},5574:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M74.163 21.837C66.938 14.612 58.217 11 48 11s-18.938 3.612-26.163 10.837C14.612 29.062 11 37.783 11 48c0 8.586 2.589 16.155 7.766 22.706l-2.256 3.31c-1.573 2.307-1.735 4.697-.489 7.172C17.301 83.729 19.369 85 22.223 85H48c10.217 0 18.938-3.612 26.163-10.837C81.388 66.938 85 58.217 85 48s-3.612-18.938-10.837-26.163Zm-46.67 5.657C33.158 21.83 39.993 19 48 19c8.008 0 14.843 2.831 20.506 8.494S77 39.992 77 48c0 8.008-2.831 14.843-8.494 20.506S56.008 77 48 77H24.158l2.942-4.316a4 4 0 0 0-.372-4.973C21.576 62.154 19 55.584 19 48c0-8.008 2.831-14.843 8.494-20.506ZM32.41 52.39c-2.315-.161-4.148-2.067-4.148-4.393 0-2.426 2.004-4.398 4.467-4.398 2.463 0 4.467 1.972 4.467 4.398 0 2.431-2.003 4.404-4.467 4.404l-.319-.01Zm15.271 0c-2.315-.161-4.148-2.067-4.148-4.393 0-2.426 2.004-4.398 4.467-4.398 2.463 0 4.467 1.972 4.467 4.398 0 2.431-2.003 4.404-4.467 4.404l-.319-.01Zm15.271 0c-2.315-.161-4.148-2.067-4.148-4.393 0-2.426 2.004-4.398 4.467-4.398 2.463 0 4.467 1.972 4.467 4.398 0 2.431-2.003 4.404-4.467 4.404l-.319-.01Z"/>',
  'CommentOutlinedIcon',
);
`},4715:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<defs><style>.b{fill-rule:evenodd}</style></defs><path d="M64 33a4 4 0 0 0-4-4H25a4 4 0 0 0-4 4v43a4 4 0 0 0 4 4h35a4 4 0 0 0 4-4V33Zm8 43c0 6.627-5.373 12-12 12H25c-6.627 0-12-5.373-12-12V33c0-6.627 5.373-12 12-12h35c6.627 0 12 5.373 12 12v43Z"/><path d="M77 50V28c0-6.627-5.373-12-12-12H46a4 4 0 0 1 0-8h19c11.046 0 20 8.954 20 20v22a4 4 0 0 1-8 0ZM52.5 40.5a4 4 0 0 1 0 8H32a4 4 0 0 1 0-8h20.5ZM43 55a4 4 0 0 1 0 8H32a4 4 0 0 1 0-8h11Z"/>',
  'CopyOutlinedIcon',
);
`},23524:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M88.4 39.6c-.7-12.6-3.6-20.6-9-24-3.8-2.4-12.7-3.5-26.8-3.5h-9.1c-14.1 0-23 1.1-26.8 3.5-5.5 3.4-8.4 11.4-8.9 24v.6c0 .1 0 .3.1.4.1.1.1.2.1.4 0 0 0 .1.1.2 0 .1.1.2.2.3.1.1.1.2.2.3.1.1.1.2.2.3l.3.3.3.3c.1.1.2.2.3.2.1.1.2.1.3.2.1.1.2.1.3.2.1 0 .2.1.4.1.1 0 .2.1.4.1.1 0 .2 0 .4.1h1.3c3 0 4.5 1.5 4.5 4.5s-1.5 4.5-4.5 4.5h-1.1c-.3 0-.5 0-.8.1-.2.1-.5.1-.7.2-.2.1-.4.2-.7.4-.2.1-.4.3-.6.5-.2.2-.3.4-.5.6-.1.1-.2.4-.3.6-.1.2-.2.5-.2.7 0 .3-.1.5 0 .8.5 12.6 3.5 20.5 8.9 23.9 3.8 2.4 12.7 3.5 26.8 3.5h9c14.1 0 23-1.1 26.8-3.5 5.4-3.4 8.4-11.3 8.9-23.9v-.6c0-.3-.1-.5-.2-.7-.1-.2-.2-.5-.3-.7-.1-.2-.3-.4-.4-.6-.2-.2-.3-.4-.5-.5-.2-.2-.4-.3-.6-.4-.2-.1-.5-.2-.7-.3-.2-.1-.5-.1-.7-.1h-1.3c-3 0-4.5-1.5-4.5-4.5s1.5-4.5 4.5-4.5h1.1c.3 0 .5 0 .8-.1.2-.1.5-.1.7-.2.2-.1.4-.2.7-.4.3-.2.4-.3.6-.5.2-.2.3-.4.5-.6.1-.2.2-.4.3-.7.1-.2.2-.5.2-.7 0-.3.1-.5 0-.8Zm-27.5-7.2c0 .3 0 .5-.1.8 0 .3-.1.5-.2.8-.1.2-.2.5-.4.7-.1.2-.3.4-.5.6l-7.4 6.9h4.6c.1.1.3.1.4.1.1 0 .3.1.4.1.2 0 .3 0 .4.1.2.1.3.1.4.2.1.1.2.1.3.2.1 0 .2.1.3.2l.3.3.3.3c0 .1.1.2.2.3.1.1.1.2.2.3.1.2.1.3.2.4 0 .2.1.3.1.4 0 .1.1.3.1.4.1.1.1.3.1.4v.8c-.1.1-.1.3-.1.4 0 .1-.1.3-.1.4 0 .2 0 .3-.1.4-.1.2-.1.3-.2.4-.1.1-.1.2-.2.3 0 .1-.1.2-.2.3l-.3.3-.3.3c-.1 0-.2.1-.3.2-.1.1-.2.1-.3.2-.2.1-.3.1-.4.2-.2 0-.3.1-.4.1-.1 0-.3.1-.4.1-.1.1-.3.1-.4.1H52v2.2h5.1c.1.1.3.1.4.1.1 0 .3.1.4.1.2 0 .3 0 .4.1.2.1.3.1.4.2.1.1.2.1.3.2.1 0 .2.1.3.2l.3.3.3.3c0 .1.1.2.2.3.1.1.1.2.2.3.1.2.1.3.2.4 0 .2.1.3.1.4 0 .1.1.3.1.4.1.1.1.3.1.4v.4c0 .1.1.3 0 .4-.1.1-.1.3-.1.4 0 .1-.1.3-.1.4 0 .2 0 .3-.1.4-.1.2-.1.3-.2.4-.1.1-.1.2-.2.3 0 .1-.1.2-.2.3l-.3.3-.3.3c-.1 0-.2.1-.3.2-.1.1-.2.1-.3.2-.2.1-.3.1-.4.2-.2 0-.3.1-.4.1-.1 0-.3.1-.4.1-.1.1-.3.1-.4.1h-4.9v4.4c-.1.1-.1.3-.1.4 0 .1-.1.3-.1.4 0 .2 0 .3-.1.4-.1.2-.1.3-.2.4-.1.1-.2.2-.2.3 0 .1-.1.2-.2.3l-.3.3-.3.3c-.1 0-.2.1-.3.2-.1.1-.2.1-.3.2-.2.1-.3.1-.4.2-.2 0-.3.1-.4.1-.1 0-.3.1-.4.1-.1.1-.3.1-.4.1h-.8c-.1-.1-.3-.1-.4-.1-.1 0-.3-.1-.4-.1-.2 0-.3 0-.4-.1-.2-.1-.3-.1-.4-.2-.1-.1-.2-.2-.3-.2-.1 0-.2-.1-.3-.2l-.3-.3-.3-.3c0-.1-.1-.2-.2-.3-.1-.1-.1-.2-.2-.3-.1-.2-.1-.3-.2-.4 0-.2-.1-.3-.1-.4 0-.1-.1-.3-.1-.4-.1-.1-.1-.3-.1-.4v-3.9h-4.9c-.1-.1-.3-.1-.4-.1-.1 0-.3-.1-.4-.1a.888.888 0 0 1-.4-.1c-.2-.1-.3-.1-.4-.2-.1-.1-.2-.1-.3-.2-.1 0-.2-.1-.3-.2l-.3-.3-.3-.3c0-.1-.1-.2-.2-.3-.1-.1-.1-.2-.2-.3-.1-.2-.1-.3-.2-.4 0-.2-.1-.3-.1-.4 0-.1-.1-.3-.1-.4-.1-.1-.1-.3-.1-.4v-.8c.1-.1.1-.3.1-.4 0-.1.1-.3.1-.4 0-.2 0-.3.1-.4.1-.2.1-.3.2-.4.1-.1.2-.2.2-.3 0-.1.1-.2.2-.3l.3-.3.3-.3c.1 0 .2-.1.3-.2.1-.1.2-.1.3-.2.2-.1.2-.2.4-.2s.3-.1.4-.1c.1 0 .3-.1.4-.1.1-.1.3-.1.4-.1H44v-2.2h-5.1c-.1-.1-.3-.1-.4-.1-.1 0-.2-.1-.4-.1s-.2 0-.4-.1-.3-.1-.4-.2c-.1-.1-.2-.1-.3-.2-.1 0-.2-.1-.3-.2l-.3-.3-.3-.3c0-.1-.1-.2-.2-.3-.1-.1-.1-.2-.2-.3-.1-.2-.1-.3-.2-.4 0-.2-.1-.3-.1-.4 0-.1-.1-.3-.1-.4-.1-.1-.1-.3-.1-.4v-.8c.1-.1.1-.3.1-.4 0-.1.1-.3.1-.4 0-.2 0-.3.1-.4.1-.2.1-.3.2-.4.1-.1.1-.2.2-.3 0-.1.1-.2.2-.3l.3-.3.3-.3c.1 0 .2-.1.3-.2.1-.1.2-.1.3-.2.2-.1.3-.1.4-.2.2 0 .3-.1.4-.1.1 0 .3-.1.4-.1.1-.1.3-.1.4-.1h4.6l-7.4-6.9c-.2-.2-.3-.4-.5-.6-.2-.2-.3-.4-.4-.7-.1-.3-.1-.5-.2-.8-.1-.3-.1-.5-.1-.8v-.4c.1-.1.1-.3.1-.4 0-.1.1-.3.1-.4 0-.2 0-.3.1-.4.1-.2.1-.3.2-.4.1-.1.1-.2.2-.3 0-.1.1-.2.2-.3l.3-.3.3-.3c.1 0 .2-.1.3-.2.1-.1.2-.1.3-.2.2-.1.3-.1.4-.2.2 0 .3-.1.4-.1.1 0 .3-.1.4-.1.1-.1.3-.1.4-.1h.4c.3 0 .6.1.8.1.2 0 .5.1.7.2.3.1.5.2.7.3.2.2.4.3.6.5l6.2 5.8 6-6.3c.2-.2.4-.4.6-.5.2-.1.5-.2.7-.3.2-.1.5-.2.7-.2.3-.1.5-.1.8-.1h.4c.1.1.3.1.4.1.1 0 .3.1.4.1.2 0 .3 0 .4.1.2.1.3.1.4.2.1.1.2.1.3.2.1 0 .2.1.3.2l.3.3.3.3c0 .1.1.2.2.3.1.1.1.2.2.3.1.2.1.3.2.4 0 .2.1.3.1.4 0 .1.1.3.1.4.1.1.1.3.1.4v.4Z"/>',
  'CouponFilledIcon',
);
`},26143:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M83.742 42.535a4.423 4.423 0 0 0-.484-.026c-2.976 0-4.464 1.503-4.464 4.51 0 3.005 1.488 4.508 4.464 4.508.162 0 .323-.008.484-.026 2.108-.232 4.004 1.307 4.234 3.437.02.193.027.386.02.58-.515 12.623-3.463 20.621-8.846 23.993-3.782 2.37-12.662 3.532-26.64 3.488l-4.518-.01-4.509.01c-13.974.044-22.852-1.12-26.633-3.488-5.383-3.372-8.331-11.37-8.845-23.993-.087-2.141 1.56-3.948 3.68-4.037.191-.007.383-.001.573.02a4.4 4.4 0 0 0 .483.026c2.976 0 4.464-1.503 4.464-4.509 0-3.006-1.488-4.51-4.464-4.51-.162 0-.323.01-.484.027a3.815 3.815 0 0 1-2.822-.832 3.89 3.89 0 0 1-1.432-3.183c.512-12.64 3.457-20.65 8.837-24.025 3.782-2.373 12.665-3.538 26.649-3.494l4.519.01 4.504-.01h.004c13.981-.043 22.862 1.121 26.644 3.494 5.38 3.376 8.325 11.384 8.837 24.025a3.903 3.903 0 0 1-1.013 2.788 3.824 3.824 0 0 1-3.242 1.227Zm-8.636-21.448c2.672 1.676 4.335 6.361 4.988 14.054-2.028.53-3.837 1.597-5.424 3.202-2.372 2.395-3.558 5.287-3.558 8.675 0 3.388 1.186 6.28 3.558 8.676 1.587 1.603 3.394 2.67 5.421 3.2-.655 7.675-2.319 12.349-4.99 14.022-2.534 1.588-10.056 2.362-22.566 2.323l-4.527-.01-4.54.01c-12.512.039-20.035-.735-22.57-2.323-2.67-1.674-4.334-6.347-4.989-14.022 2.027-.53 3.834-1.597 5.42-3.2 2.372-2.396 3.558-5.288 3.558-8.676s-1.186-6.28-3.557-8.675c-1.588-1.604-3.396-2.671-5.424-3.201.653-7.694 2.316-12.379 4.988-14.055 2.533-1.59 10.057-2.365 22.57-2.326l4.528.01 4.54-.01h.003c12.514-.04 20.038.736 22.571 2.326ZM44.025 63.828v-4.004h-4.5c-2.195 0-3.975-1.798-3.975-4.016s1.78-4.016 3.976-4.016h4.498v-2.184h-4.498c-2.196 0-3.976-1.798-3.976-4.016s1.78-4.016 3.976-4.016h4.189l-7.31-6.951a4.035 4.035 0 0 1-1.25-2.924c0-2.218 1.78-4.016 3.975-4.016 1.013 0 1.987.39 2.725 1.092l.002.002L48 34.62l6.144-5.843a3.954 3.954 0 0 1 2.726-1.092c2.195 0 3.975 1.798 3.975 4.016a4.035 4.035 0 0 1-1.25 2.924l-7.31 6.951h4.19c2.195 0 3.975 1.798 3.975 4.016s-1.78 4.016-3.976 4.016h-4.498v2.184h4.498c2.196 0 3.976 1.798 3.976 4.016s-1.78 4.016-3.976 4.016h-4.498v4.004c0 2.218-1.78 4.016-3.976 4.016-2.196 0-3.975-1.798-3.975-4.016Z"/>',
  'CouponOutlinedIcon',
);
`},72814:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M36.917 36.105v5.659h9.357v3.762h-9.33c1.466 5.395 5.012 8.658 10.024 10.553l-2.506 3.816c-5.119-2.92-7.892-5.92-9.465-9.605-.826 1.895-1.973 3.606-3.44 5.158-1.466 1.553-3.465 3.053-6.025 4.553L23 56.606c5.545-2.843 8.958-6.317 9.784-11.08h-8.771v-3.762h8.931V36l3.973.105Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M62.815 36.185v1.552h8.558v2.816h-8.559v1.026h7.653v2.606h-7.652v1.026h9.544v2.895H59.962l-.986 1.079h11.038v3.052a35.127 35.127 0 0 1-4.72 3.158c2.08.527 4.64.947 7.705 1.237l-1.12 3.21c-4.478-.71-8.078-1.578-10.77-2.578-2.747.973-6.373 1.868-10.879 2.631l-1.146-3.105a55.057 55.057 0 0 0 7.999-1.5 21.387 21.387 0 0 1-2.666-1.947c-1.013.763-2 1.42-2.986 1.973l-1.84-2.762c2.48-1.342 4.585-2.817 6.292-4.449h-6.186v-2.894h9.599v-1.026h-7.679v-2.606h7.679v-1.026H50.71v-2.816h8.585v-1.71l3.519.158Zm-5.119 15.869A16.786 16.786 0 0 0 61.135 54c1.093-.421 2.453-1.079 4.079-1.947h-7.518Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M68 13c11.046 0 20 8.954 20 20v30c0 11.046-8.954 20-20 20H28C16.954 83 8 74.046 8 63V33c0-11.046 8.954-20 20-20h40Zm-40 8c-6.627 0-12 5.373-12 12v30c0 6.627 5.373 12 12 12h40c6.627 0 12-5.373 12-12V33c0-6.627-5.373-12-12-12H28Z"/>',
  'DMVipOutlinedIcon',
);
`},26655:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M40 9h16a4.028 4.028 0 0 1 2.828 1.162 3.95 3.95 0 0 1-1.297 6.47 4.006 4.006 0 0 1-1.531.302H40a4.006 4.006 0 0 1-1.886-.468 4.015 4.015 0 0 1-1.44-1.295A3.931 3.931 0 0 1 36 12.967a3.945 3.945 0 0 1 1.778-3.298A4.004 4.004 0 0 1 40 9ZM12 21.955h72a4.006 4.006 0 0 1 1.886.469 4.015 4.015 0 0 1 1.44 1.294A3.931 3.931 0 0 1 88 25.922a3.945 3.945 0 0 1-1.778 3.299A4.015 4.015 0 0 1 84 29.89h-4.03v37.274c0 5.478-1.952 10.153-5.857 14.026C70.208 85.063 65.493 87 59.97 87H36.029c-5.523 0-10.237-1.937-14.142-5.81-3.905-3.873-5.858-8.548-5.858-14.026V29.89H12a4.043 4.043 0 0 1-1.886-.468 4.016 4.016 0 0 1-1.44-1.294 3.97 3.97 0 0 1-.655-1.816 3.933 3.933 0 0 1 .889-2.905 3.97 3.97 0 0 1 1.561-1.149A4.013 4.013 0 0 1 12 21.955Zm12.03 7.935v37.274c0 3.287 1.17 6.092 3.514 8.416 2.343 2.324 5.172 3.486 8.485 3.486h23.942c3.313 0 6.142-1.162 8.485-3.486 2.343-2.324 3.515-5.13 3.515-8.416V29.89H24.029ZM35 44.127a3.947 3.947 0 0 1 1.778-3.298 4.07 4.07 0 0 1 1.06-.498 4.064 4.064 0 0 1 1.554-.152 4.003 4.003 0 0 1 1.83.65 3.995 3.995 0 0 1 1.474 1.78A3.955 3.955 0 0 1 43 44.127v19.836a3.947 3.947 0 0 1-2.114 3.499 4.045 4.045 0 0 1-2.278.45 4.098 4.098 0 0 1-1.139-.284 4.045 4.045 0 0 1-1.297-.86 3.994 3.994 0 0 1-1-1.653A3.973 3.973 0 0 1 35 63.963V44.127Zm18.008 0a3.947 3.947 0 0 1 1.778-3.298 4.07 4.07 0 0 1 1.06-.498 4.064 4.064 0 0 1 1.554-.152 4.003 4.003 0 0 1 1.83.65 3.995 3.995 0 0 1 1.473 1.78 3.955 3.955 0 0 1 .305 1.518v19.836a3.947 3.947 0 0 1-2.115 3.499 4.045 4.045 0 0 1-2.277.45 4.098 4.098 0 0 1-1.139-.284 4.045 4.045 0 0 1-1.298-.86 3.994 3.994 0 0 1-.999-1.653 3.973 3.973 0 0 1-.172-1.152V44.127Z"/>',
  'DeleteOutlinedIcon',
);
`},68754:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<defs><style>.b{fill-rule:evenodd}</style></defs><path d="M62.605 12c6.755 0 12.52 2.498 17.293 7.495C84.633 24.451 87 30.417 87 37.391c0 3.384-.603 6.58-1.81 9.587-.053.144-.107.28-.163.406-4.219 10.164-14.918 21.67-32.096 34.521l-.29.218a3.985 3.985 0 0 1-.497.332c-.36.203-.714.413-1.058.633A5.64 5.64 0 0 1 48 84h-.002a5.64 5.64 0 0 1-3.084-.911c-.345-.22-.698-.43-1.058-.633a4.026 4.026 0 0 1-.498-.333 36.315 36.315 0 0 0-.29-.219C25.89 69.054 15.191 57.547 10.973 47.386a7.054 7.054 0 0 1-.164-.412C9.603 43.968 9 40.774 9 37.392c0-6.975 2.367-12.94 7.102-17.896C20.875 14.5 26.64 12 33.395 12c5.731 0 10.6 1.537 14.605 4.61C52.006 13.537 56.874 12 62.605 12Zm-.008 8c-3.134 0-5.86.654-8.176 1.96l-9.134 9.514 10.104 6.511a4.024 4.024 0 0 1 .765 6.126l-7.105 7.632a4.026 4.026 0 0 1-5.892-5.486l3.827-4.111-10.167-6.552a4.026 4.026 0 0 1-.722-6.171l6.532-6.805C40.099 20.873 37.025 20 33.403 20c-4.49 0-8.338 1.692-11.54 5.075C18.621 28.501 17 32.64 17 37.49c0 2.377.416 4.601 1.247 6.671.023.056.044.113.064.17l.025.06c3.637 8.886 13.466 19.38 29.486 31.478l.167.126L48 76l.012-.007.165-.125c16.02-12.097 25.85-22.59 29.488-31.478l.028-.067.06-.162c.832-2.07 1.248-4.294 1.248-6.673 0-4.849-1.621-8.987-4.863-12.413C70.935 21.692 67.088 20 62.597 20Z"/>',
  'DislikeOutlinedIcon',
);
`},69485:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M30.997 62.765H28.41c-5.083 0-9.418-1.794-13.005-5.38C11.802 53.782 10 49.417 10 44.288v-.092c0-9.119 5.26-15.104 15.78-17.954C28.198 15.414 35.605 10 48 10s19.802 5.414 22.22 16.242C80.74 29.092 86 35.077 86 44.196v.092c0 5.129-1.802 9.495-5.405 13.097-3.587 3.586-7.922 5.38-13.005 5.38h-2.588a4 4 0 0 1-1.528-.307 4.005 4.005 0 0 1-2.39-2.937 4.13 4.13 0 0 1-.057-1.18 4.125 4.125 0 0 1 .285-1.148 4.012 4.012 0 0 1 1.156-1.572 4.075 4.075 0 0 1 1.006-.608 4.03 4.03 0 0 1 1.137-.288c.13-.013.26-.019.391-.019h2.588c2.89 0 5.35-1.015 7.38-3.045 2.027-2.026 3.04-4.483 3.04-7.373v-.092c0-5.099-3.436-8.528-10.309-10.289-2.86-.732-4.59-2.567-5.192-5.503-1.415-6.897-6.251-10.345-14.51-10.345-8.257 0-13.093 3.448-14.508 10.345-.602 2.936-2.333 4.77-5.192 5.503-6.873 1.76-10.309 5.19-10.309 10.29v.091c0 2.89 1.013 5.348 3.04 7.373 2.03 2.03 4.49 3.045 7.38 3.045h2.587a3.935 3.935 0 0 1 1.53.307 4.032 4.032 0 0 1 1.005.608 4.008 4.008 0 0 1 1.156 1.572 3.992 3.992 0 0 1 .285 1.147 4.07 4.07 0 0 1-.654 2.634 3.98 3.98 0 0 1-1.102 1.112 4 4 0 0 1-1.828.66c-.13.012-.26.019-.392.019ZM44.005 43.29a4.07 4.07 0 0 1 .673-2.24 3.992 3.992 0 0 1 1.439-1.314 4.004 4.004 0 0 1 1.491-.456 3.965 3.965 0 0 1 3.217 1.16 3.954 3.954 0 0 1 .698.95 3.98 3.98 0 0 1 .395 1.113 4.132 4.132 0 0 1 .077.787v29.98l4.194-3.585a3.996 3.996 0 0 1 1.886-.895 3.966 3.966 0 0 1 3.523 1.118 3.978 3.978 0 0 1 .866 1.307 4.043 4.043 0 0 1 .304 1.542 4.058 4.058 0 0 1-.816 2.44 4 4 0 0 1-.595.634l-9.999 8.55c-.142.121-.289.235-.438.339A3.989 3.989 0 0 1 48 86a3.954 3.954 0 0 1-2.304-.737 3.99 3.99 0 0 1-.615-.541 5.615 5.615 0 0 1-.44-.34l-9.998-8.55a3.996 3.996 0 0 1-1.042-1.38 4.048 4.048 0 0 1-.198-2.863 4.072 4.072 0 0 1 .735-1.387 3.998 3.998 0 0 1 3.088-1.473 3.965 3.965 0 0 1 2.584.956l4.195 3.587V43.29Z"/>',
  'DownloadOutlinedIcon',
);
`},98346:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M73.097 78.061c2.212.001 4.005 1.778 4.005 3.97 0 2.191-1.794 3.968-4.008 3.968H17.006a4.039 4.039 0 0 1-1.475-.278A3.97 3.97 0 0 1 13 82.03a3.971 3.971 0 0 1 2.63-3.728c.44-.16.906-.241 1.377-.242h56.09ZM65 10c.04 0 4.163.014 7.082 2.906l7.982 7.908S83 23.72 83 27.83c0 .022-.008 4.117-2.934 7.016L43.773 70.799c-.01.01-2.564 2.533-6.157 2.863l-12.402 1.14c-.02.002-3.284.293-5.605-2.005 0 0-2.328-2.306-2.024-5.553l1.15-12.285s.334-3.568 2.891-6.1l36.292-35.953S60.852 10 65.001 10ZM27.292 54.472c-.507.502-.577 1.208-.578 1.22l-1.038 11.095 11.2-1.028c.72-.066 1.231-.573 1.231-.573l27.81-27.55-10.815-10.714-27.81 27.55Zm37.709-36.535c-.824 0-1.41.574-1.417.582l-2.816 2.79 10.815 10.714 2.816-2.79c.584-.577.587-1.393.587-1.403 0-.822-.587-1.403-.587-1.403l-7.982-7.908c-.58-.575-1.398-.581-1.416-.581Z"/>',
  'EditOutlinedIcon',
);
`},83666:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M33.6 13h28.8c8.96 0 13.543.018 16.953 1.79a16.09 16.09 0 0 1 6.861 6.877C87.982 25.085 88 29.677 88 38.658v18.684c0 8.981-.018 13.573-1.786 16.991a16.09 16.09 0 0 1-6.861 6.877C75.943 82.982 71.361 83 62.4 83H33.6c-8.96 0-13.543-.018-16.953-1.79a16.09 16.09 0 0 1-6.861-6.877C8.018 70.915 8 66.323 8 57.342V38.658c0-8.981.018-13.573 1.786-16.991a16.09 16.09 0 0 1 6.861-6.877C20.057 13.018 24.64 13 33.6 13Zm0 8.018c-7.705 0-12.129.297-13.271.89a7.87 7.87 0 0 0-3.44 3.449c-.386.745-.646 2.885-.78 6.418l1.033.427 27.37 11.296c1.556.642 2.5.989 2.829 1.04.438.07.876.07 1.313.003.327-.051 1.268-.397 2.821-1.038l27.383-11.3.003-.002 1.03-.426c-.134-3.533-.394-5.673-.78-6.418a7.87 7.87 0 0 0-3.44-3.448c-1.142-.594-5.566-.89-13.271-.89H33.6ZM80 40.402 54.521 50.917c-2.14.883-3.687 1.399-4.64 1.547-1.261.196-2.522.195-3.784-.004-.95-.15-2.494-.666-4.631-1.548L16 40.402v16.94c0 7.722.296 12.156.888 13.301a7.87 7.87 0 0 0 3.44 3.448c1.143.594 5.567.89 13.272.89h28.8c7.705 0 12.129-.296 13.271-.89a7.87 7.87 0 0 0 3.44-3.448c.593-1.145.889-5.579.889-13.301v-16.94Z"/>',
  'EmailOutlinedIcon',
);
`},55581:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M55.291 13.296h19.97c2.088 0 3.878.74 5.369 2.216 1.49 1.478 2.236 3.25 2.236 5.32v19.786a3.935 3.935 0 0 1-.47 1.862 3.89 3.89 0 0 1-.697.93 3.969 3.969 0 0 1-1.661.987 4.045 4.045 0 0 1-1.548.151 4.005 4.005 0 0 1-2.923-1.736 3.942 3.942 0 0 1-.672-2.194v-13.84L57.938 43.547a3.997 3.997 0 0 1-3.596 1.081 3.943 3.943 0 0 1-1.102-.39 4.043 4.043 0 0 1-.939-.69 3.943 3.943 0 0 1-1.09-3.563 3.928 3.928 0 0 1 1.09-2.022l16.957-16.769H55.29a4.016 4.016 0 0 1-3.08-1.444 3.915 3.915 0 0 1-.886-2.118 3.908 3.908 0 0 1 .652-2.58 3.935 3.935 0 0 1 1.1-1.09 3.944 3.944 0 0 1 1.057-.496 4.012 4.012 0 0 1 1.157-.17ZM40.709 82.704h-19.97c-2.088 0-3.878-.739-5.369-2.216-1.49-1.477-2.236-3.25-2.236-5.32V55.383a3.935 3.935 0 0 1 .47-1.861 3.89 3.89 0 0 1 .697-.931 3.99 3.99 0 0 1 2.818-1.157 4.048 4.048 0 0 1 1.526.3 4.002 4.002 0 0 1 1.555 1.144 3.92 3.92 0 0 1 .905 2.505v13.84l16.957-16.768a3.997 3.997 0 0 1 3.596-1.082 3.965 3.965 0 0 1 1.437.59 4.01 4.01 0 0 1 .867.778 3.888 3.888 0 0 1 .601.994 3.91 3.91 0 0 1 0 3.023 3.926 3.926 0 0 1-.864 1.28l-16.957 16.77H40.71a4.046 4.046 0 0 1 1.525.3 3.977 3.977 0 0 1 2.289 2.502 3.93 3.93 0 0 1 .095 1.917 3.916 3.916 0 0 1-.828 1.734 3.94 3.94 0 0 1-1.202.978 3.977 3.977 0 0 1-1.488.447c-.13.013-.26.02-.391.02Z"/>',
  'EnlargeOutlinedIcon',
);
`},19056:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<defs><style>.b{fill-rule:evenodd}</style></defs><path fill-rule="evenodd" clip-rule="evenodd" d="M64 10c12.15 0 22 9.85 22 22v32c0 12.15-9.85 22-22 22H32c-12.15 0-22-9.85-22-22V32c0-12.15 9.85-22 22-22h32Zm-32 8c-7.732 0-14 6.268-14 14v32c0 7.732 6.268 14 14 14h32c7.732 0 14-6.268 14-14V32c0-7.732-6.268-14-14-14H32Z"/><path d="M30 46a4 4 0 0 1 0-8h6a2 2 0 0 0 2-2v-6a4 4 0 0 1 8 0v6c0 5.523-4.477 10-10 10h-6ZM54 70a4 4 0 0 1-4-4v-6c0-5.523 4.477-10 10-10h6a4 4 0 0 1 0 8h-6a2 2 0 0 0-2 2v6a4 4 0 0 1-4 4Z"/>',
  'ExitFullScreenOutlinedIcon',
);
`},50853:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M68 12c11.046 0 20 8.954 20 20v32c0 11.046-8.954 20-20 20H28C16.954 84 8 75.046 8 64V32c0-11.046 8.954-20 20-20h40Zm-40 8c-6.627 0-12 5.373-12 12v32c0 6.627 5.373 12 12 12h2V20h-2Zm38 56h2c6.627 0 12-5.373 12-12V32c0-6.627-5.373-12-12-12h-2v56Zm-28 0h20V20H38v56ZM23 41a4 4 0 0 1 4 4v6a4 4 0 0 1-8 0v-6a4 4 0 0 1 4-4Zm50 0a4 4 0 0 1 4 4v6a4 4 0 0 1-8 0v-6a4 4 0 0 1 4-4Z"/>',
  'ExtractOutlinedIcon',
);
`},44085:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M71.944 20.815c4.97 0 8.492 3.548 8.526 3.582 3.509 3.56 3.53 8.586 3.53 8.646v5.621c0 6.748-5.628 10.347-5.628 10.347l-7.936 5.071c-1.873 1.197-1.876 3.44-1.876 3.45v18.24c0 5.024-3.476 8.59-3.53 8.646C61.497 87.999 56.503 88 56.503 88H39.496c-4.962 0-8.48-3.538-8.523-3.582-3.513-3.563-3.532-8.595-3.533-8.647v-18.24c0-2.25-1.876-3.449-1.876-3.449l-7.934-5.071C12.024 45.428 12 38.719 12 38.664v-5.621c0-5.065 3.532-8.645 3.532-8.645 3.531-3.582 8.524-3.583 8.524-3.583h47.888ZM48 46a4 4 0 0 0-4 4v10a4 4 0 0 0 8 0V50a4 4 0 0 0-4-4Z"/><path d="M36 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM48 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM60 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z"/>',
  'FlashLightFilledIcon',
);
`},52959:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M71.944 20.815c4.994 0 8.526 3.583 8.526 3.583 3.516 3.567 3.53 8.604 3.53 8.645v5.62c0 6.749-5.627 10.348-5.627 10.348l-7.938 5.071c-1.875 1.2-1.875 3.45-1.875 3.45v18.24c0 5.025-3.475 8.59-3.53 8.645C61.499 88 56.504 88 56.504 88H39.496c-4.993 0-8.524-3.582-8.524-3.582-3.513-3.564-3.532-8.594-3.532-8.646v-18.24c0-2.25-1.876-3.45-1.876-3.45l-7.934-5.071C12 45.414 12 38.664 12 38.664v-5.62c0-5.066 3.532-8.646 3.532-8.646 3.53-3.582 8.524-3.583 8.524-3.583h47.888Zm-47.888 8.152c-4 0-4.019 4.04-4.019 4.076v5.62c0 2.231 1.845 3.43 1.876 3.45l7.937 5.073c5.628 3.598 5.627 10.345 5.627 10.345v18.24c0 4.05 3.968 4.077 4.019 4.077h17.008c3.995 0 4.019-4.03 4.019-4.076v-18.24c0-6.749 5.63-10.346 5.63-10.346l7.934-5.073c1.876-1.2 1.876-3.45 1.876-3.45v-5.62c0-4.075-4.019-4.076-4.019-4.076H24.056ZM47.98 45.92c2.22 0 4.019 1.825 4.019 4.076v9.756c0 2.252-1.8 4.076-4.019 4.076-2.219 0-4.018-1.825-4.018-4.076v-9.756c0-2.25 1.8-4.076 4.018-4.076ZM59.051 8c2.22 0 4.018 1.825 4.018 4.076 0 2.251-1.799 4.076-4.018 4.076H36.949c-2.22 0-4.018-1.825-4.018-4.076C32.93 9.825 34.73 8 36.949 8h22.102Z"/>',
  'FlashLightOutlinedIcon',
);
`},51526:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M51.865 44.135h29.267c2.21 0 3.935 1.725 3.866 3.865 0 2.209-1.726 3.934-3.866 3.865H51.865v29.267c0 2.21-1.725 3.935-3.865 3.866-2.209 0-3.934-1.726-3.865-3.866V51.865H14.868c-2.21 0-3.935-1.725-3.866-3.865.069-2.14 1.726-3.934 3.865-3.865h29.268V14.868c0-2.21 1.725-3.935 3.865-3.866 2.209 0 3.934 1.726 3.865 3.865v29.268Z"/>',
  'FollowOutlinedIcon',
);
`},90836:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M66 50a4 4 0 0 1 4 4v6c0 5.523-4.477 10-10 10h-6a4 4 0 0 1 0-8h6a2 2 0 0 0 2-2v-6a4 4 0 0 1 4-4ZM42 26a4 4 0 0 1 0 8h-6a2 2 0 0 0-2 2v6a4 4 0 0 1-8 0v-6c0-5.523 4.477-10 10-10h6Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M64 10c12.15 0 22 9.85 22 22v32c0 12.15-9.85 22-22 22H32c-12.15 0-22-9.85-22-22V32c0-12.15 9.85-22 22-22h32Zm-32 8c-7.732 0-14 6.268-14 14v32c0 7.732 6.268 14 14 14h32c7.732 0 14-6.268 14-14V32c0-7.732-6.268-14-14-14H32Z"/>',
  'FullScreenOutlinedIcon',
);
`},29798:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M57.523 13c10.668 0 16.122.022 20.182 2.13a19.156 19.156 0 0 1 8.168 8.188C87.977 27.388 88 32.854 88 43.545v8.91c0 10.691-.022 16.158-2.127 20.227a19.156 19.156 0 0 1-8.168 8.187C73.645 82.978 68.19 83 57.523 83H38.477c-10.667 0-16.122-.022-20.182-2.13a19.156 19.156 0 0 1-8.168-8.188C8.023 68.612 8 63.146 8 52.455v-8.91c0-10.691.023-16.158 2.127-20.227a19.156 19.156 0 0 1 8.168-8.187C22.355 13.02 27.809 13 38.477 13h19.046ZM42.04 33.988c3.723-1.803 7.651-1.182 10.549 1.735l.19.19.156.222c2.332 3.321 2.183 6.891-.328 9.613-1.422 1.54-3.52 2.723-6.096 3.57 2.022 1.504 4.525 2.856 7.521 4.047a3.186 3.186 0 0 1 1.782 4.133 3.174 3.174 0 0 1-4.123 1.785c-3.798-1.51-7.021-3.3-9.65-5.379v21.077h15.483c13.995 0 16.455-1.208 16.5-1.231 3.12-1.62 4.74-4.743 4.749-4.758C79.995 66.627 80 52.58 80 52.455v-8.91c0-14.062-1.212-16.504-1.228-16.537-1.621-3.134-4.749-4.758-4.749-4.758-2.371-1.231-16.5-1.232-16.5-1.232H42.04v12.97Zm-8-12.935s-10.091.174-12.062 1.197c0 0-3.128 1.624-4.748 4.758C17.21 27.042 16 29.484 16 43.545v8.91c0 .124.005 14.172 1.229 16.537.007.014 1.628 3.137 4.748 4.758.041.021 2.074 1.024 12.062 1.195V55.342c-1.44 1.388-3.294 2.852-5.572 4.433a3.172 3.172 0 0 1-4.42-.802 3.188 3.188 0 0 1 .803-4.43c2.377-1.651 4.128-3.097 5.24-4.238-2.223-.432-4.213-1.118-5.764-2.059-5.69-3.45-5.595-11.14-.445-14.322 3.112-1.924 6.676-1.55 10.158.896V21.053Zm-.35 22.224c-2.81-3.798-5.16-4.745-6.476-3.931-1.153.712-1.174 2.5.4 3.457 1.273.77 3.262 1.293 5.553 1.533.169-.355.344-.709.524-1.059Zm14.217-3.234c-1.492-1.303-3.629-.818-5.867 1.836v2.037c.227-.046.454-.095.68-.146 2.535-.586 4.414-1.468 5.224-2.344.391-.425.437-.662-.037-1.383Z"/>',
  'GiftCardOutlinedIcon',
);
`},16810:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="m42.693 81.477 1.828 1.02a3.972 3.972 0 1 0 3.873-6.937l-1.596-.89-.159-.118C30.686 62.726 20.9 52.47 17.277 43.784a6.02 6.02 0 0 0-.025-.058 3.98 3.98 0 0 0-.064-.166c-.828-2.024-1.242-4.198-1.242-6.521 0-4.74 1.615-8.785 4.843-12.134 3.188-3.307 7.019-4.96 11.491-4.96 4.865 0 8.74 1.551 11.626 4.655a3.974 3.974 0 0 0 5.822-.002c2.88-3.102 6.755-4.653 11.624-4.653 4.47 0 8.3 1.654 11.49 4.962 3.229 3.35 4.844 7.394 4.845 12.132a3.972 3.972 0 0 0 7.945 0c0-6.875-2.357-12.757-7.07-17.645C73.81 14.464 68.073 12 61.352 12c-5.707 0-10.553 1.515-14.537 4.546C42.828 13.516 37.983 12 32.28 12c-6.724 0-12.461 2.464-17.212 7.392C10.356 24.279 8 30.162 8 37.039c0 3.335.6 6.485 1.801 9.449.054.146.108.28.163.406 4.199 10.02 14.846 21.367 31.942 34.04.18.132.276.204.29.215.157.122.323.231.497.328Zm-25.45-37.773Zm49.63 4.046a3.972 3.972 0 0 1 7.946 0v9.207l9.209.001a3.972 3.972 0 1 1 0 7.944h-9.21v9.207a3.972 3.972 0 0 1-7.945 0v-9.207l-9.21-.001a3.972 3.972 0 1 1 0-7.944h9.21V47.75Z"/>',
  'HeartAddOutlinedIcon',
);
`},34886:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M52.143 82.455c-.36.203-.713.414-1.057.633A5.64 5.64 0 0 1 48 84h-.002a5.64 5.64 0 0 1-3.084-.911c-.345-.22-.697-.43-1.057-.633a4.023 4.023 0 0 1-.498-.333 38.133 38.133 0 0 0-.292-.219C25.89 69.055 15.192 57.547 10.974 47.386a7.03 7.03 0 0 1-.164-.411C9.603 43.968 9 40.774 9 37.392c0-6.975 2.367-12.94 7.101-17.896C20.875 14.499 26.64 12 33.395 12c5.731 0 10.6 1.537 14.605 4.61C52.006 13.538 56.874 12 62.604 12c6.756 0 12.52 2.499 17.294 7.496C84.633 24.452 87 30.416 87 37.39c0 3.384-.604 6.58-1.81 9.586a6.97 6.97 0 0 1-.163.406c-4.22 10.164-14.918 21.672-32.096 34.522l-.29.218a3.993 3.993 0 0 1-.498.332Z"/>',
  'HeartFilledIcon',
);
`},67197:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M52.143 82.455c-.36.203-.713.414-1.057.633A5.64 5.64 0 0 1 48 84h-.002a5.64 5.64 0 0 1-3.084-.911c-.345-.22-.697-.43-1.057-.633a4.023 4.023 0 0 1-.498-.333 38.133 38.133 0 0 0-.292-.219C25.89 69.055 15.192 57.547 10.974 47.386a7.03 7.03 0 0 1-.164-.411C9.603 43.968 9 40.774 9 37.392c0-6.975 2.367-12.94 7.101-17.896C20.875 14.499 26.64 12 33.395 12c5.731 0 10.6 1.537 14.605 4.61C52.006 13.538 56.874 12 62.604 12c6.756 0 12.52 2.499 17.294 7.496C84.633 24.452 87 30.416 87 37.39c0 3.384-.604 6.58-1.81 9.586a6.97 6.97 0 0 1-.163.406c-4.22 10.164-14.918 21.672-32.096 34.522l-.29.218a3.993 3.993 0 0 1-.498.332Zm-3.967-7.022-.165.124-.012.007-.01-.006a55.07 55.07 0 0 0-.167-.125C31.793 63.44 21.96 53.04 18.321 44.232a4.98 4.98 0 0 0-.025-.06 4.136 4.136 0 0 0-.064-.168c-.832-2.052-1.248-4.256-1.248-6.612 0-4.808 1.622-8.91 4.866-12.305 3.203-3.354 7.052-5.03 11.545-5.03 4.888 0 8.782 1.573 11.681 4.72a3.977 3.977 0 0 0 2.779 1.283 3.971 3.971 0 0 0 3.068-1.283c2.9-3.147 6.794-4.72 11.681-4.72 4.494 0 8.343 1.676 11.546 5.03 3.244 3.396 4.866 7.497 4.866 12.304 0 2.357-.416 4.562-1.247 6.614a3.797 3.797 0 0 0-.062.16l-.027.066c-3.64 8.81-13.475 19.212-29.504 31.202Z"/>',
  'HeartOutlinedIcon',
);
`},82348:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M48 88a40.024 40.024 0 0 0 18.856-4.723 40.035 40.035 0 0 0 9.428-6.993 39.842 39.842 0 0 0 4.975-6.061 39.928 39.928 0 0 0 5.019-10.612 40.031 40.031 0 0 0 1.289-17.48 39.92 39.92 0 0 0-2.612-9.438 39.922 39.922 0 0 0-4.827-8.521 39.897 39.897 0 0 0-6.752-7.092 40.155 40.155 0 0 0-6.52-4.357 40.129 40.129 0 0 0-7.245-3A39.948 39.948 0 0 0 48 8a39.999 39.999 0 1 0 0 80ZM36.004 39.46c-.079-2.86 1.017-5.455 3.288-7.783C41.683 29.226 44.548 28 47.888 28c3.31 0 6.174 1.175 8.592 3.525 2.346 2.28 3.519 4.875 3.52 7.785 0 .054 0 .11-.002.17-.06 2.722-.784 5.177-2.174 7.366-.765 1.205-2.008 2.627-3.73 4.267-.973.926-1.592 1.583-1.859 1.97-.231.335-.347.66-.347.976 0 2.176-1.791 3.941-4 3.941a4.03 4.03 0 0 1-2.829-1.154 3.913 3.913 0 0 1-1.171-2.787v-.006c0-1.929.578-3.73 1.73-5.4.576-.836 1.548-1.905 2.916-3.208 1.253-1.193 2.089-2.12 2.508-2.78.61-.962.93-2.08.958-3.356v.004c0-.714-.38-1.439-1.137-2.175-.862-.837-1.853-1.255-2.975-1.255-1.068 0-2.01.418-2.828 1.256-.724.743-1.077 1.445-1.059 2.107l.001.107c0 2.177-1.79 3.941-4 3.941-2.166 0-3.939-1.7-3.998-3.834ZM52 66a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"/>',
  'HelpCircleFilledIcon',
);
`},93081:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M48 8c11.046 0 20.474 3.905 28.284 11.716C84.094 27.526 88 36.954 88 48s-3.905 20.474-11.716 28.284C68.474 84.094 59.046 88 48 88s-20.474-3.905-28.284-11.716C11.906 68.474 8 59.046 8 48s3.905-20.474 11.716-28.284C27.526 11.906 36.954 8 48 8Zm0 8c-8.837 0-16.379 3.124-22.627 9.373C19.124 31.62 16 39.163 16 48s3.124 16.379 9.373 22.627C31.62 76.876 39.163 80 48 80s16.379-3.124 22.627-9.373C76.876 64.38 80 56.837 80 48s-3.124-16.379-9.373-22.627C64.38 19.124 56.837 16 48 16ZM36.004 39.46c-.079-2.86 1.017-5.454 3.288-7.783C41.683 29.226 44.548 28 47.888 28c3.31 0 6.174 1.175 8.592 3.526 2.346 2.279 3.519 4.874 3.52 7.784 0 .054 0 .11-.002.17-.06 2.722-.784 5.177-2.174 7.366-.765 1.205-2.008 2.627-3.73 4.267-.973.926-1.592 1.583-1.859 1.97-.231.336-.347.661-.347.976 0 2.177-1.791 3.941-4 3.941a4.03 4.03 0 0 1-2.829-1.154 3.913 3.913 0 0 1-1.171-2.787v-.005c0-1.93.578-3.73 1.73-5.401.576-.835 1.548-1.904 2.916-3.208 1.253-1.193 2.089-2.12 2.508-2.78.61-.962.93-2.08.958-3.356v.004c0-.713-.38-1.438-1.137-2.175-.862-.837-1.853-1.255-2.975-1.255-1.068 0-2.01.419-2.828 1.257-.724.742-1.077 1.444-1.059 2.106l.001.107c0 2.177-1.79 3.942-4 3.942-2.166 0-3.939-1.7-3.998-3.834ZM52 66a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"/>',
  'HelpCircleOutlinedIcon',
);
`},50842:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M41.926 11.045a10.046 10.046 0 0 1 12.148 0l23.29 17.708A21.833 21.833 0 0 1 86 46.13v18.995C86 77.206 76.15 87 64 87H32c-12.15 0-22-9.794-22-21.875V46.13a21.833 21.833 0 0 1 8.636-17.377l23.29-17.708ZM48 49a4 4 0 0 0-4 4v10a4 4 0 1 0 8 0V53a4 4 0 0 0-4-4Z"/>',
  'HomeFilledIcon',
);
`},88234:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 49a4 4 0 0 1 4 4v10a4 4 0 1 1-8 0V53a4 4 0 0 1 4-4Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M41.926 11.044a10.045 10.045 0 0 1 12.148 0l23.29 17.709A21.833 21.833 0 0 1 86 46.129v18.995C86 77.207 76.15 87 64 87H32c-12.15 0-22-9.794-22-21.876V46.13a21.833 21.833 0 0 1 8.636-17.376l23.29-17.709Zm7.289 6.32a2.009 2.009 0 0 0-2.43 0L23.496 35.072A13.893 13.893 0 0 0 18 46.129v18.995c0 7.689 6.268 13.921 14 13.921h32c7.732 0 14-6.233 14-13.92V46.129c0-4.335-2.032-8.423-5.496-11.057l-23.29-17.708Z"/>',
  'HomeOutlinedIcon',
);
`},20657:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M83 53.35C83 72.487 67.33 88 48 88S13 73.3 13 53.35c0-3.724 1.16-8.282 2.663-11.327 1.189-2.408 3.239-1.217 4.015 1.355 1.396 4.629 3.928 6.822 3.928 6.822s-2.094-15.75 14.318-31.5c3.88-3.723 8.28-6.885 12.102-9.313 4.019-2.551 9.395.985 10.83 5.524A26.31 26.31 0 0 0 64.97 22.9C72.924 33.4 83 40.75 83 53.35Z"/>',
  'HotFilledIcon',
);
`},75627:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<defs><style>.b{fill-rule:evenodd}</style></defs><path d="M75.836 63.463a4.005 4.005 0 0 1 5.42-.86 3.981 3.981 0 0 1 1.047 5.544 7.275 7.275 0 0 1-3.01 2.508l.002.004-22.317 10.45a20.052 20.052 0 0 1-16.714.132l-23.5-10.556.002-.002a7.28 7.28 0 0 1-3.069-2.536 3.981 3.981 0 0 1 1.047-5.543 4.003 4.003 0 0 1 5.414.855l23.39 10.507a12.032 12.032 0 0 0 10.03-.08l22.258-10.423Zm.004-15.96a4.004 4.004 0 0 1 5.416-.854 3.981 3.981 0 0 1 1.047 5.543 7.283 7.283 0 0 1-3.092 2.547l-22.633 9.992a20.054 20.054 0 0 1-15.91.12L16.844 54.766l-.055-.024a7.284 7.284 0 0 1-3.092-2.55 3.981 3.981 0 0 1 1.047-5.542 4.003 4.003 0 0 1 5.412.85l23.639 10.008a12.033 12.033 0 0 0 9.547-.072l22.498-9.931ZM40.678 14.58a20.054 20.054 0 0 1 15.892.127l21.397 9.438.013.006c2.98 1.328 4.723 4.094 4.723 7.058 0 2.918-1.69 5.638-4.586 6.99l.002.004-20.8 10.239a20.052 20.052 0 0 1-17.4.148L17.946 38.23c-2.932-1.342-4.646-4.084-4.646-7.023 0-2.964 1.743-5.73 4.723-7.058a3.84 3.84 0 0 1 .072-.032l22.584-9.54Z"/>',
  'LayerFilledIcon',
);
`},50755:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M75.836 63.463a4.005 4.005 0 0 1 5.42-.86 3.981 3.981 0 0 1 1.047 5.544 7.275 7.275 0 0 1-3.01 2.508l.002.004-22.317 10.45a20.052 20.052 0 0 1-16.714.132l-23.5-10.556.002-.002a7.28 7.28 0 0 1-3.069-2.536 3.981 3.981 0 0 1 1.047-5.543 4.003 4.003 0 0 1 5.414.855l23.39 10.507a12.032 12.032 0 0 0 10.03-.08l22.258-10.423Zm.004-15.96a4.004 4.004 0 0 1 5.416-.854 3.981 3.981 0 0 1 1.047 5.543 7.283 7.283 0 0 1-3.092 2.547l-22.633 9.992a20.054 20.054 0 0 1-15.91.12L16.844 54.766l-.055-.024a7.284 7.284 0 0 1-3.092-2.55 3.981 3.981 0 0 1 1.047-5.542 4.003 4.003 0 0 1 5.412.85l23.639 10.008a12.033 12.033 0 0 0 9.547-.072l22.498-9.931ZM40.678 14.58a20.054 20.054 0 0 1 15.892.127l21.397 9.438.013.006c2.98 1.328 4.723 4.094 4.723 7.058 0 2.918-1.69 5.638-4.586 6.99l.002.004-20.8 10.239a20.052 20.052 0 0 1-17.4.148L17.946 38.23c-2.932-1.342-4.646-4.084-4.646-7.023 0-2.964 1.743-5.73 4.723-7.058a3.84 3.84 0 0 1 .072-.032l22.584-9.54ZM53.334 22a12.033 12.033 0 0 0-9.535-.076L21.79 31.22l21.547 10.156a12.032 12.032 0 0 0 10.44-.088l20.452-10.07-20.896-9.216Z"/>',
  'LayerOutlinedIcon',
);
`},32102:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<defs><clipPath id="a"><path style="fill:none" d="M0 0h96v96H0z"/></clipPath><mask id="b" data-name="mask" x="0" y="0" width="96" height="96" maskUnits="userSpaceOnUse"><path d="M96 0H0v96h96V0Z" style="fill:#fff" data-name="mask0 18 221"/></mask></defs><g style="clip-path:url(#a)"><g style="mask:url(#b)"><path d="m73.84 42.07 3.89-3.89C81.24 34.67 83 30.42 83 25.45s-1.76-9.21-5.27-12.73C74.22 9.21 69.97 7.45 65 7.45s-9.21 1.76-12.73 5.27L35.3 29.69c-3.51 3.51-5.27 7.76-5.27 12.73s1.76 9.21 5.27 12.73a4.008 4.008 0 0 0 5.66 0 4.004 4.004 0 0 0 0-5.66c-1.95-1.95-2.93-4.31-2.93-7.07s.98-5.12 2.93-7.07l16.97-16.97c1.95-1.95 4.31-2.93 7.07-2.93s5.12.98 7.07 2.93c1.95 1.95 2.93 4.31 2.93 7.07s-.98 5.12-2.93 7.07l-3.89 3.89a4.008 4.008 0 0 0 0 5.66 4.008 4.008 0 0 0 5.66 0Zm-57.28 6.37-3.89 3.89C9.16 55.84 7.4 60.09 7.4 65.06s1.76 9.21 5.27 12.73c3.51 3.51 7.76 5.27 12.73 5.27s9.21-1.76 12.73-5.27L55.1 60.82c3.51-3.51 5.27-7.76 5.27-12.73s-1.76-9.21-5.27-12.73a4.008 4.008 0 0 0-5.66 0 4.004 4.004 0 0 0 0 5.66c1.95 1.95 2.93 4.31 2.93 7.07s-.98 5.12-2.93 7.07L32.47 72.13c-1.95 1.95-4.31 2.93-7.07 2.93s-5.12-.98-7.07-2.93c-1.95-1.95-2.93-4.31-2.93-7.07s.98-5.12 2.93-7.07l3.89-3.89a4.008 4.008 0 0 0 0-5.66 4.008 4.008 0 0 0-5.66 0Z" style="fill-rule:evenodd"/></g></g>',
  'LinkOutlinedIcon',
);
`},20573:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M34.316 49.956c5.005 0 8.544 3.504 8.544 3.504 3.539 3.503 3.54 8.455 3.54 8.455v10.126c0 4.952-3.54 8.455-3.54 8.455C39.327 83.992 34.335 84 34.316 84H24.084c-4.997 0-8.532-3.493-8.544-3.504C12.008 77 12 72.06 12 72.041V61.915c0-4.952 3.54-8.455 3.54-8.455 3.539-3.502 8.544-3.504 8.544-3.504h10.232ZM79.972 72.12c2.225 0 4.028 1.784 4.028 3.986s-1.803 3.986-4.028 3.986H54.796c-2.224 0-4.028-1.784-4.028-3.986s1.804-3.986 4.028-3.986h25.176Zm-55.888-14.19c-1.668 0-2.848 1.168-2.848 1.168-1.18 1.167-1.18 2.818-1.18 2.818v10.126c0 1.651 1.18 2.818 1.18 2.818 1.18 1.167 2.848 1.168 2.848 1.168h10.232c1.668 0 2.848-1.168 2.848-1.168 1.176-1.163 1.18-2.807 1.18-2.818V61.915c0-1.646-1.174-2.812-1.18-2.818-1.176-1.164-2.837-1.168-2.848-1.168H24.084Zm55.888-4.547c2.225 0 4.028 1.785 4.028 3.986 0 2.202-1.803 3.987-4.028 3.987H54.796c-2.224 0-4.028-1.785-4.028-3.987 0-2.201 1.804-3.986 4.028-3.986h25.176ZM34.316 12c.019 0 5.011.008 8.544 3.504.011.01 3.54 3.51 3.54 8.455v10.126c0 .018-.008 4.959-3.54 8.455 0 0-3.539 3.504-8.544 3.504H24.084s-5.004-.001-8.544-3.504c0 0-3.54-3.502-3.54-8.455V23.959s0-4.953 3.54-8.455c0 0 3.539-3.504 8.544-3.504h10.232Zm45.656 22.647c2.225 0 4.028 1.785 4.028 3.987 0 2.201-1.803 3.986-4.028 3.986H54.796c-2.224 0-4.028-1.785-4.028-3.986 0-2.202 1.804-3.987 4.028-3.987h25.176ZM24.084 19.973s-1.668 0-2.848 1.168c0 0-1.18 1.167-1.18 2.818v10.126c0 .01.004 1.654 1.18 2.818.007.007 1.184 1.168 2.848 1.168h10.232c.01 0 1.672-.004 2.848-1.168 0 0 1.18-1.167 1.18-2.818V23.959s0-1.65-1.18-2.818c0 0-1.18-1.168-2.848-1.168H24.084Zm55.888-4.062c2.225 0 4.028 1.784 4.028 3.986s-1.803 3.986-4.028 3.986H54.796c-2.224 0-4.028-1.784-4.028-3.986s1.804-3.986 4.028-3.986h25.176Z"/>',
  'ListOutlinedIcon',
);
`},46269:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M48 8c10.013 0 18.463 3.261 25.349 9.783C80.449 24.51 83.999 32.958 84 43.13c0 10.965-7.348 23.395-22.045 37.287-4.187 3.957-7.471 6.285-9.852 6.983-2.735.802-5.47.802-8.206 0-2.381-.698-5.665-3.026-9.852-6.983C19.348 66.524 12 54.094 12 43.129c0-10.171 3.551-18.62 10.652-25.346C29.538 11.261 37.987 8 48 8Zm-.589 24.015a12.13 12.13 0 0 0-1.752.215 12.027 12.027 0 0 0-2.79.922 11.941 11.941 0 0 0-2.017 1.21 11.929 11.929 0 0 0-1.744 1.58 12.101 12.101 0 0 0-1.691 2.402 11.941 11.941 0 0 0-1.36 4.48 12.13 12.13 0 0 0 .073 2.937 11.974 11.974 0 0 0 2.231 5.387 11.961 11.961 0 0 0 6.156 4.335 11.882 11.882 0 0 0 2.894.502 12.048 12.048 0 0 0 3.505-.344 11.85 11.85 0 0 0 1.676-.554 12.215 12.215 0 0 0 2.075-1.11 11.732 11.732 0 0 0 1.392-1.085 12.121 12.121 0 0 0 1.58-1.744 11.732 11.732 0 0 0 .654-.98 12.029 12.029 0 0 0 1.477-3.827A11.853 11.853 0 0 0 60 44a12.048 12.048 0 0 0-.913-4.592 12.215 12.215 0 0 0-1.11-2.075 11.732 11.732 0 0 0-1.085-1.392 12.121 12.121 0 0 0-1.744-1.58 11.93 11.93 0 0 0-2.017-1.209 12.099 12.099 0 0 0-2.215-.793 12.027 12.027 0 0 0-3.505-.344Z"/>',
  'LocationFilledIcon',
);
`},92181:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M48.001 28C56.837 28 64 35.165 64 44.001 64 52.837 56.837 59.999 48.001 60c-8.836 0-16-7.163-16.001-15.999C32 35.164 39.164 28 48.001 28ZM48 36a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M47.999 8c19.595 0 36 14.394 36 35.167 0 7.795-4.638 16.021-9.78 22.914-5.281 7.081-11.735 13.58-16.534 18.054-5.53 5.154-13.84 5.154-19.37 0-4.8-4.474-11.252-10.973-16.535-18.054C16.64 59.188 12 50.962 12 43.167 12 22.394 28.405 8 47.999 8Zm0 8.034c-15.832 0-28.147 11.363-28.147 27.133 0 4.944 3.155 11.318 8.17 18.04 4.873 6.533 10.938 12.662 15.58 16.988 2.533 2.362 6.262 2.362 8.796 0 4.641-4.326 10.707-10.455 15.58-16.988 5.014-6.721 8.17-13.096 8.17-18.04 0-15.77-12.317-27.133-28.149-27.133Z"/>',
  'LocationOutlinedIcon',
);
`},77805:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M48 8c11.046 0 20 8.954 20 20v8.4c9.129 1.854 16 9.924 16 19.6v12c0 11.046-8.954 20-20 20H32c-11.046 0-20-8.954-20-20V56c0-9.676 6.871-17.746 16-19.6V28c0-11.046 8.954-20 20-20Zm0 44a4 4 0 0 0-4 4v12a4 4 0 0 0 8 0V56a4 4 0 0 0-4-4Zm0-36c-6.627 0-12 5.373-12 12v8h24v-8c0-6.627-5.373-12-12-12Z"/>',
  'LockFilledIcon',
);
`},94486:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 52a4 4 0 0 1 4 4v12a4 4 0 0 1-8 0V56a4 4 0 0 1 4-4Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M48 8c11.046 0 20 8.954 20 20v8.4c9.129 1.854 16 9.924 16 19.6v12c0 11.046-8.954 20-20 20H32c-11.046 0-20-8.954-20-20V56c0-9.676 6.871-17.746 16-19.6V28c0-11.046 8.954-20 20-20ZM32 44c-6.627 0-12 5.373-12 12v12c0 6.627 5.373 12 12 12h32c6.627 0 12-5.373 12-12V56c0-6.627-5.373-12-12-12H32Zm16-28c-6.627 0-12 5.373-12 12v8h24v-8c0-6.627-5.373-12-12-12Z"/>',
  'LockOutlinedIcon',
);
`},83056:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M15.234 13.644 5.78 31.496c-3.19 6.241-2.093 11.756 3.292 16.545 5.09 4.526 10.463 4.833 16.12.92l6.301-4.358.72.767c.815.87 1.71 1.667 2.684 2.39 4.36 3.23 9.342 4.619 14.947 4.165 5.634-.455 10.286-2.64 13.954-6.555l.72-.767 6.301 4.359c5.656 3.912 11.03 3.605 16.12-.921 5.384-4.789 6.473-10.321 3.264-16.597l-9.412-17.772C78.858 9.891 75.641 8 71.141 8H24.87c-4.49 0-7.7 1.881-9.635 5.644Zm-2.385 21.512 9.412-17.773.027-.051c.454-.888 1.314-1.332 2.58-1.332h46.274c1.267 0 2.127.444 2.58 1.332l9.467 17.875c1.286 2.518.782 4.797-1.514 6.839-1.99 1.769-4.107 1.877-6.354.323l-6.544-4.527c-3.58-2.476-6.842-2.143-9.785.998l-.977 1.042c-2.27 2.421-5.205 3.778-8.807 4.07-3.633.293-6.832-.585-9.597-2.635a12.002 12.002 0 0 1-1.616-1.435l-.976-1.042c-2.944-3.142-6.205-3.474-9.785-.998l-6.545 4.527c-2.246 1.553-4.364 1.446-6.354-.323-2.295-2.042-2.79-4.338-1.486-6.89Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M18.197 72V48h-7.95v24c0 4.418 1.553 8.19 4.657 11.314C18.008 86.438 21.756 88 26.146 88h43.719c4.39 0 8.137-1.562 11.241-4.686 3.105-3.124 4.657-6.896 4.657-11.314V48h-7.95v24c0 5.333-2.649 8-7.948 8h-43.72c-5.299 0-7.948-2.667-7.948-8Z"/>',
  'MallOutlinedIcon',
);
`},21178:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M57 78.031c2.21 0 4 1.784 4 3.985 0 2.2-1.79 3.984-4 3.984H39c-2.21 0-4-1.784-4-3.984 0-2.201 1.79-3.985 4-3.985h18ZM48.016 10c2.209 0 4 1.784 4 3.984v1.721c9.218 1.193 16.089 8.037 16.089 8.037 8.293 8.262 8.32 19.934 8.32 20.01l-.001 19.944H82c2.21 0 4 1.784 4 3.985 0 2.2-1.79 3.984-4 3.984H14c-2.21 0-4-1.784-4-3.984s1.79-3.985 4-3.985h5.607V43.752c0-11.719 8.318-20.006 8.322-20.01 6.848-6.821 16.03-8.029 16.087-8.036v-1.72a3.993 3.993 0 0 1 4-3.986Zm0 13.423c-8.453 0-14.431 5.954-14.431 5.954-5.96 5.938-5.977 14.328-5.978 14.375v19.944h40.817V43.752c0-8.42-5.977-14.375-5.977-14.375-5.958-5.935-14.375-5.954-14.43-5.954Z"/>',
  'MessageOutlinedIcon',
);
`},23703:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M48 8c22.091 0 40 17.909 40 40S70.091 88 48 88 8 70.091 8 48 25.909 8 48 8Zm9.667 20c-1.104 0-2.166.39-2.97 1.088L48 34.908l-6.697-5.82A4.534 4.534 0 0 0 38.333 28C35.94 28 34 29.79 34 32c0 1.103.493 2.156 1.363 2.912l7.967 6.924h-4.565c-2.393 0-4.333 1.791-4.333 4 0 2.21 1.94 4 4.333 4h4.903v2.176h-4.903c-2.393 0-4.333 1.79-4.333 4 0 2.209 1.94 4 4.333 4h4.903V64c0 2.21 1.94 4 4.333 4 2.393 0 4.333-1.791 4.333-4v-3.988h4.902c2.393 0 4.333-1.791 4.333-4 0-2.21-1.94-4-4.333-4h-4.902v-2.176h4.902c2.393 0 4.333-1.79 4.333-4 0-2.209-1.94-4-4.333-4h-4.565l7.967-6.924C61.508 34.156 62 33.102 62 32c0-2.21-1.94-4-4.333-4Z"/>',
  'MoneyCircleFilledIcon',
);
`},62e3:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M57.667 28C60.06 28 62 29.79 62 32c0 1.102-.493 2.156-1.362 2.912l-7.967 6.924h4.565c2.393 0 4.333 1.791 4.333 4 0 2.21-1.94 4-4.333 4h-4.902v2.176h4.902c2.393 0 4.333 1.79 4.333 4 0 2.209-1.94 4-4.333 4h-4.902V64c0 2.209-1.94 4-4.333 4-2.393 0-4.333-1.79-4.333-4v-3.988h-4.903c-2.393 0-4.333-1.791-4.333-4 0-2.21 1.94-4 4.333-4h4.903v-2.176h-4.903c-2.393 0-4.333-1.79-4.333-4 0-2.209 1.94-4 4.333-4h4.565l-7.967-6.924C34.493 34.156 34 33.102 34 32c0-2.21 1.94-4 4.333-4 1.104 0 2.166.39 2.97 1.088L48 34.908l6.697-5.82A4.534 4.534 0 0 1 57.667 28Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M48 8c22.091 0 40 17.909 40 40S70.091 88 48 88 8 70.091 8 48 25.909 8 48 8Zm0 8c-17.673 0-32 14.327-32 32 0 17.673 14.327 32 32 32 17.673 0 32-14.327 32-32 0-17.673-14.327-32-32-32Z"/>',
  'MoneyCircleOutlinedIcon',
);
`},46694:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M20 40a8 8 0 1 1 0 16 8 8 0 0 1 0-16ZM48 40a8 8 0 1 1 0 16 8 8 0 0 1 0-16ZM76 40a8 8 0 1 1 0 16 8 8 0 0 1 0-16Z"/>',
  'MoreHorizontalOutlinedIcon',
);
`},60383:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M40 76a8 8 0 1 1 16 0 8 8 0 0 1-16 0ZM40 48a8 8 0 1 1 16 0 8 8 0 0 1-16 0ZM40 20a8 8 0 1 1 16 0 8 8 0 0 1-16 0Z"/>',
  'MoreVerticalOutlinedIcon',
);
`},53039:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M48 8c22.091 0 40 17.909 40 40 0 13.085-6.283 24.702-15.997 32H84a4 4 0 0 1 0 8H52c-.328 0-.646-.04-.951-.115A40.583 40.583 0 0 1 48 88C25.909 88 8 70.091 8 48S25.909 8 48 8Zm0 50a6 6 0 1 0 0 12 6 6 0 0 0 0-12ZM32 42a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm32 0a6 6 0 1 0 0 12 6 6 0 0 0 0-12ZM48 26a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z"/>',
  'MovieFilledIcon',
);
`},91970:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 58a6 6 0 1 1 0 12 6 6 0 0 1 0-12ZM32 42a6 6 0 1 1 0 12 6 6 0 0 1 0-12ZM64 42a6 6 0 1 1 0 12 6 6 0 0 1 0-12ZM48 26a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M48 8c22.091 0 40 17.909 40 40 0 13.085-6.283 24.702-15.997 32H84a4 4 0 0 1 0 8H52c-.328 0-.646-.04-.951-.115A40.583 40.583 0 0 1 48 88C25.909 88 8 70.091 8 48S25.909 8 48 8Zm0 8c-17.673 0-32 14.327-32 32 0 17.673 14.327 32 32 32 17.673 0 32-14.327 32-32 0-17.673-14.327-32-32-32Z"/>',
  'MovieOutlinedIcon',
);
`},51755:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M82 48c0-18.778-15.222-34-34-34S14 29.222 14 48s15.222 34 34 34v6C25.909 88 8 70.091 8 48S25.909 8 48 8s40 17.909 40 40-17.909 40-40 40v-6c18.778 0 34-15.222 34-34Z"/>',
  'NotCheckedCircleOutlinedIcon',
);
`},63858:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M66 8H30c-4.418 0-8.19 1.562-11.314 4.686C15.562 15.81 14 19.582 14 24v48c0 4.418 1.562 8.19 4.686 11.314C21.811 86.438 25.582 88 30 88h36c4.418 0 8.19-1.562 11.314-4.686C80.438 80.19 82 76.418 82 72V24c0-4.418-1.562-8.19-4.686-11.314C74.19 9.562 70.418 8 66 8ZM24.343 18.343C25.905 16.781 27.791 16 30 16h36c5.333 0 8 2.667 8 8v48c0 5.333-2.667 8-8 8H30c-5.333 0-8-2.667-8-8V24c0-2.21.781-4.095 2.343-5.657Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M32.64 27.634h30.713a3.974 3.974 0 0 1 1.531.304 4.015 4.015 0 0 1 1.795 1.474 3.98 3.98 0 0 1 .655 1.83 4.011 4.011 0 0 1-.655 2.614 3.94 3.94 0 0 1-.788.87 3.998 3.998 0 0 1-2.538.908H32.641a4.008 4.008 0 0 1-2.828-1.172 3.989 3.989 0 0 1-1.153-2.436 4.011 4.011 0 0 1 .655-2.614 3.99 3.99 0 0 1 2.546-1.701 3.972 3.972 0 0 1 .78-.077ZM32.64 43.632h17.538a3.98 3.98 0 0 1 1.886.472 3.99 3.99 0 0 1 1.942 2.367 3.896 3.896 0 0 1 .153.769 3.95 3.95 0 0 1-.153 1.553 3.971 3.971 0 0 1-.736 1.376 4.012 4.012 0 0 1-2.312 1.386 4.033 4.033 0 0 1-.78.077H32.641a4.008 4.008 0 0 1-2.828-1.172 3.989 3.989 0 0 1-1.153-2.436 4.011 4.011 0 0 1 .655-2.615 3.99 3.99 0 0 1 2.546-1.7 3.972 3.972 0 0 1 .78-.077Z"/>',
  'OrderOutlinedIcon',
);
`},48160:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M31.757 12a8 8 0 0 1 8 8v56a8 8 0 0 1-8 8H19a8 8 0 0 1-8-8V20a8 8 0 0 1 8-8h12.757ZM77 12a8 8 0 0 1 8 8v56a8 8 0 0 1-8 8H64.243a8 8 0 0 1-8-8V20a8 8 0 0 1 8-8H77Z"/>',
  'PauseFilledIcon',
);
`},73334:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M30 12c5.523 0 10 4.477 10 10v52c0 5.523-4.477 10-10 10h-9c-5.523 0-10-4.477-10-10V22c0-5.523 4.477-10 10-10h9Zm-9 8a2 2 0 0 0-2 2v52a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V22a2 2 0 0 0-2-2h-9ZM75 12c5.523 0 10 4.477 10 10v52c0 5.523-4.477 10-10 10h-9c-5.523 0-10-4.477-10-10V22c0-5.523 4.477-10 10-10h9Zm-9 8a2 2 0 0 0-2 2v52a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V22a2 2 0 0 0-2-2h-9Z"/>',
  'PauseOutlinedIcon',
);
`},20248:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M80.908 22.518c0-2.58-.075-4.25-.225-5.011-1.016-5.16-4.078-8.254-9.187-9.28C70.743 8.076 69.09 8 66.536 8H47.954c-9.1 0-16.867 3.25-23.302 9.75C18.217 24.25 15 32.096 15 41.288s3.217 17.038 9.652 23.537c2.519 2.545 5.242 4.591 8.17 6.14-5.61 2.162-10.71 5.564-15.304 10.204a4.044 4.044 0 0 0-.859 1.298 4.033 4.033 0 0 0 1.46 4.859 3.94 3.94 0 0 0 3.716.37 3.887 3.887 0 0 0 .998-.604c.1-.084.196-.171.288-.264 7.057-7.13 15.577-10.694 25.558-10.694s18.5 3.565 25.558 10.694a3.967 3.967 0 0 0 2.413 1.153 3.902 3.902 0 0 0 1.904-.286 3.902 3.902 0 0 0 .998-.603 3.945 3.945 0 0 0 .78-.87 4.01 4.01 0 0 0 .592-1.443 4.028 4.028 0 0 0-1.085-3.61c-4.826-4.876-10.214-8.384-16.162-10.525 2.704-1.506 5.23-3.446 7.58-5.819 6.434-6.5 9.651-14.345 9.651-23.537v-18.77Zm-7.923 0v18.77c0 6.982-2.444 12.941-7.331 17.878-4.888 4.937-10.788 7.406-17.7 7.406-6.912 0-12.812-2.469-17.7-7.406-4.887-4.937-7.33-10.896-7.33-17.878 0-6.982 2.443-12.942 7.33-17.88 4.888-4.936 10.788-7.405 17.7-7.405h18.582c2.034 0 3.172.025 3.415.073 1.647.331 2.634 1.329 2.962 2.992.048.246.072 1.395.072 3.45ZM28.626 42.864c0 2.21 1.774 4.002 3.962 4.002s3.962-1.792 3.962-4.002v-4.802c0-2.21-1.774-4.002-3.962-4.002s-3.962 1.791-3.962 4.002v4.802Zm16.64 0c0 2.21 1.773 4.002 3.962 4.002 2.188 0 3.961-1.792 3.961-4.002v-4.802c0-2.21-1.773-4.002-3.962-4.002-2.188 0-3.961 1.791-3.961 4.002v4.802Z"/>',
  'PersonalOutlinedIcon',
);
`},87687:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M36.597 32.95a7 7 0 1 1 0 14 7 7 0 0 1 0-14Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M68 14s8.285 0 14.143 5.857c0 0 5.857 5.859 5.857 14.143v28s0 8.285-5.857 14.143C82.139 76.146 76.282 82 68 82H28s-8.285 0-14.143-5.857C13.857 76.143 8 70.284 8 62V34s0-8.285 5.857-14.143c0 0 5.859-5.857 14.143-5.857h40Zm-40 8s-4.97 0-8.485 3.515c0 0-3.515 3.514-3.515 8.485v28s0 4.97 3.515 8.485C19.517 70.488 23.03 74 28 74h1.063l14.722-16.36c4.433-4.927 11.052-5.276 11.052-5.276 6.618-.348 11.545 4.085 11.545 4.085.616.555 1.171 1.17 1.18 1.18l10.17 11.281C78.741 67.42 80 64.97 80 62V34s0-4.97-3.515-8.485c0 0-3.514-3.515-8.485-3.515H28Zm27.258 38.353c-3.31.175-5.526 2.638-5.526 2.638L39.825 74H68s1.333-.002 3.107-.49l-9.486-10.525c-.276-.306-.583-.582-.59-.59-2.456-2.209-5.751-2.043-5.773-2.042Z"/>',
  'PictureOutlinedIcon',
);
`},58206:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M14 22.217c0-9.526 10.655-15.376 18.958-10.407l43.081 25.782c7.948 4.757 7.948 16.058 0 20.815L32.958 84.19C24.655 89.159 14 83.308 14 73.782V22.217Z"/>',
  'PlayFilledIcon',
);
`},33041:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M14 24.93C14 13.239 26.855 6.163 36.803 12.2l38.012 23.068c9.58 5.814 9.58 19.649 0 25.462L36.803 83.8C26.855 89.838 14 82.763 14 71.07V24.93Zm8 46.14c0 5.353 5.949 8.745 10.652 5.89l38.013-23.068c4.447-2.699 4.447-9.086 0-11.785L32.652 19.04C27.95 16.184 22 19.576 22 24.931v46.138Z"/>',
  'PlayOutlinedIcon',
);
`},21282:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<defs><style>.b{fill-rule:evenodd}</style></defs><path d="M43.387 47.981v-19.75c0-.761-.27-1.3-.582-1.629a1.616 1.616 0 0 0-1.205-.512c-.487 0-.895.188-1.204.512-.312.33-.58.868-.58 1.628v30.832a4 4 0 0 1-6.845 2.812l-6.407-6.48a2.062 2.062 0 0 0-2.937 0c-.836.846-.836 2.258 0 3.103l19.372 19.596C45.545 80.668 48.92 82 52.966 82h5.424c6.374 0 9.932-1.306 11.984-3.335 2.043-2.02 3.44-5.597 3.44-12.209 0-2.54.047-7.786.093-12.373a7.016 7.016 0 0 0-5.2-6.85l-17.32-4.63v5.378a4 4 0 0 1-8 0Zm12.681-20.247c0-8.18-6.543-14.734-14.52-14.734-7.975 0-14.519 6.553-14.519 14.734 0 .88.077 1.74.223 2.581a4 4 0 0 1-7.883 1.364 23.117 23.117 0 0 1-.34-3.945C19.03 15.222 29.07 5 41.55 5s22.52 10.222 22.52 22.734a4 4 0 0 1-8 0Zm-4.681 6.588 19.386 5.18a15.016 15.016 0 0 1 11.133 14.663c-.047 4.6-.093 9.8-.093 12.291 0 7.471-1.535 13.667-5.814 17.897C71.729 88.576 65.575 90 58.389 90h-5.423c-5.925 0-11.435-2.013-15.657-6.283L17.939 64.12c-3.917-3.962-3.917-10.39 0-14.351 3.799-3.844 9.91-3.982 13.877-.417V28.23c0-5.515 4.158-10.14 9.785-10.14 5.628 0 9.787 4.625 9.787 10.14v6.092Z"/>',
  'PressOutlinedIcon',
);
`},23764:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M31 52c6.627 0 12 5.373 12 12v10c0 6.627-5.373 12-12 12H21c-6.627 0-12-5.373-12-12V64c0-6.627 5.373-12 12-12h10Zm30 4a4 4 0 0 1 4 4v20a4 4 0 0 1-8 0V60a4 4 0 0 1 4-4Zm18 0a4 4 0 0 1 4 4v20a4 4 0 0 1-8 0V60a4 4 0 0 1 4-4Zm-58 4a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4V64a4 4 0 0 0-4-4H21ZM31 8c6.627 0 12 5.373 12 12v10c0 6.627-5.373 12-12 12H21c-6.627 0-12-5.373-12-12V20c0-6.627 5.373-12 12-12h10Zm44 0c6.627 0 12 5.373 12 12v10c0 6.627-5.373 12-12 12H65c-6.627 0-12-5.373-12-12V20c0-6.627 5.373-12 12-12h10Zm-54 8a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4V20a4 4 0 0 0-4-4H21Zm44 0a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4V20a4 4 0 0 0-4-4H65Z"/>',
  'QRCodeOutlinedIcon',
);
`},71374:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M58.019 16h-26.01c-3.316 0-6.146 1.172-8.49 3.515-2.344 2.343-3.516 5.171-3.516 8.485v40c0 3.314 1.172 6.142 3.516 8.485C25.864 78.828 28.693 80 32.01 80h28.01c3.316 0 6.145-1.172 8.49-3.515 2.343-2.343 3.515-5.171 3.515-8.485V38.66a3.98 3.98 0 0 1 .473-1.886 3.993 3.993 0 0 1 2.748-2.038 3.982 3.982 0 0 1 1.943.096 4.006 4.006 0 0 1 2.667 2.666 4.045 4.045 0 0 1 .173 1.162V68c0 5.523-1.954 10.237-5.86 14.142C70.26 86.047 65.543 88 60.018 88H32.01c-5.526 0-10.242-1.953-14.149-5.858C13.953 78.237 12 73.522 12 68V28c0-5.523 1.953-10.237 5.86-14.142C21.767 9.953 26.483 8 32.008 8h26.01a3.996 3.996 0 0 1 3.094 1.462 3.953 3.953 0 0 1 .604 1.007 3.992 3.992 0 0 1 0 3.062 3.979 3.979 0 0 1-.868 1.297A4.009 4.009 0 0 1 58.018 16Zm19.15-4.8a3.991 3.991 0 0 1 2.049-1.094 3.967 3.967 0 0 1 1.56 0 3.978 3.978 0 0 1 1.759.831 3.97 3.97 0 0 1 1.158 1.562 3.992 3.992 0 0 1 0 3.061 4.005 4.005 0 0 1-.867 1.298L61.606 38.07a4.04 4.04 0 0 1-1.298.867 4.006 4.006 0 0 1-5.06-1.81 3.989 3.989 0 0 1-.396-2.666 3.954 3.954 0 0 1 .395-1.105 3.993 3.993 0 0 1 .7-.943l21.222-21.213Zm-46.52 22.65h12.406a4.017 4.017 0 0 1 2.223.673 3.978 3.978 0 0 1 1.306 1.44 3.99 3.99 0 0 1 .3 3.047 3.97 3.97 0 0 1-1 1.668 3.97 3.97 0 0 1-1.298.867 4.014 4.014 0 0 1-1.531.304H30.649a3.985 3.985 0 0 1-1.887-.472 3.982 3.982 0 0 1-1.44-1.306 3.953 3.953 0 0 1-.598-1.442 3.996 3.996 0 0 1 3.144-4.703 3.974 3.974 0 0 1 .78-.077Zm0 19.957h30.725a3.984 3.984 0 0 1 1.886.472 3.983 3.983 0 0 1 1.643 1.642 4.006 4.006 0 0 1-.202 4.108 4.02 4.02 0 0 1-1.441 1.306 3.98 3.98 0 0 1-1.886.472H30.649a4.015 4.015 0 0 1-2.224-.674 3.975 3.975 0 0 1-1.104-1.104 3.94 3.94 0 0 1-.502-1.061 3.954 3.954 0 0 1-.172-1.161 4.01 4.01 0 0 1 .675-2.222 3.993 3.993 0 0 1 2.934-1.759c.13-.013.262-.02.393-.02Z"/>',
  'QuestionnaireOutlinedIcon',
);
`},74248:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M66 8c6.627 0 11.314 4.685 11.314 4.685C82 17.37 82 23.995 82 24v48c0 6.624-4.68 11.31-4.686 11.314C72.63 88 66.006 88 66 88H30c-6.627 0-11.314-4.686-11.314-4.686C13.998 78.629 14 72 14 72V24c0-6.627 4.686-11.315 4.686-11.315C23.37 8.002 29.994 8 30 8h36Zm8 32.16c-4.981 3.32-10.71 5.155-10.71 5.155-1.513 7.054-7.784 12.343-15.29 12.343-7.506 0-13.777-5.29-15.29-12.343C26.982 43.48 22 40.16 22 40.16V72c0 7.997 7.994 8 8 8h36c8 0 8-8 8-8V40.16Zm-26-5.775a7.637 7.637 0 1 0 0 15.273 7.637 7.637 0 0 0 0-15.273ZM30 16c-3.312 0-5.656 2.344-5.656 2.344C22.002 20.686 22 24 22 24v6.012c.896.834 1.899 1.634 1.924 1.654 4.229 3.376 9.232 5.313 9.266 5.326 2.094-6.168 7.934-10.607 14.81-10.607s12.716 4.439 14.81 10.607c5.023-1.937 9.266-5.326 9.266-5.326A38.497 38.497 0 0 0 74 30.012V24c0-7.997-7.994-8-8-8H30Z"/>',
  'RedPocketOutlinedIcon',
);
`},47282:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="m77.515 42.126-8.787-3.197a3.948 3.948 0 0 0-2.137-.164 3.98 3.98 0 0 0-.584 7.642h.003l14.65 5.332a3.92 3.92 0 0 0 1.144.234 4.005 4.005 0 0 0 1.899-.367 4.005 4.005 0 0 0 1.252-.918 4.006 4.006 0 0 0 .805-1.327c.16-.44.24-.893.24-1.361 0-10.493-3.71-19.45-11.13-26.87C67.45 13.71 58.493 10 48 10c-10.493 0-19.45 3.71-26.87 11.13a37.695 37.695 0 0 0-8.14 12.074l-.002.003a3.942 3.942 0 0 0-.238 2.327 3.95 3.95 0 0 0 .594 1.434 3.955 3.955 0 0 0 1.098 1.098 3.923 3.923 0 0 0 1.056.5 4.01 4.01 0 0 0 1.735.128 3.97 3.97 0 0 0 2.481-1.395 3.987 3.987 0 0 0 .603-.992 29.81 29.81 0 0 1 6.44-9.55c5.866-5.866 12.947-8.799 21.243-8.799s15.377 2.933 21.243 8.8c4.43 4.43 7.187 9.552 8.272 15.368ZM27.269 57.07l.003.002a3.948 3.948 0 0 0 2.137.163 3.95 3.95 0 0 0 1.434-.594 3.97 3.97 0 0 0 1.597-2.154 3.964 3.964 0 0 0-.013-2.351 3.972 3.972 0 0 0-2.434-2.543l-.003-.001-14.65-5.331a3.99 3.99 0 0 0-3.043.133 3.964 3.964 0 0 0-1.501 1.218A3.986 3.986 0 0 0 10 48c0 10.493 3.71 19.45 11.13 26.87C28.55 82.29 37.507 86 48 86c10.493 0 19.45-3.71 26.87-11.13a37.7 37.7 0 0 0 8.137-12.064l.004-.011a3.94 3.94 0 0 0 .24-2.329 3.998 3.998 0 0 0-1.09-2.037 3.904 3.904 0 0 0-.938-.696 3.974 3.974 0 0 0-4.074.193 3.984 3.984 0 0 0-1.466 1.766 29.807 29.807 0 0 1-6.44 9.55c-5.866 5.867-12.947 8.8-21.243 8.8s-15.377-2.933-21.243-8.8c-4.43-4.43-7.187-9.552-8.272-15.368l8.784 3.196Z"/>',
  'RefreshOutlinedIcon',
);
`},88668:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<defs><style>.b{fill-rule:evenodd}</style></defs><path d="M70.916 9.255a4 4 0 0 1 5.15 2.34l6.862 18.297a4 4 0 0 1-3.526 5.398l-18.64 1.03a4 4 0 1 1-.44-7.988l7.161-.396a29.736 29.736 0 0 0-47.896 12.646 29.735 29.735 0 1 0 57.593 13.72 4 4 0 0 1 7.922 1.114 37.734 37.734 0 1 1-14.322-35.13l-2.205-5.882a4 4 0 0 1 2.341-5.15Z"/>',
  'ReplayOutlinedIcon',
);
`},40229:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M48 8.001a4 4 0 0 0-4 4v6a4 4 0 1 0 8 0v-6a4 4 0 0 0-4-4Zm22 4.536A4 4 0 0 0 64.535 14l-3 5.197a4 4 0 0 0 6.928 4l3-5.197a4 4 0 0 0-1.465-5.463ZM24.535 18a4 4 0 0 1 6.927-4l3.001 5.196a4 4 0 0 1-6.927 4L24.536 18Zm2.25 18.787C20.93 42.645 18 49.716 18 58v22h-2a4 4 0 1 0 0 8h64a4 4 0 0 0 0-8h-2V58c0-8.284-2.929-15.355-8.787-21.213C63.355 30.929 56.284 28 48 28s-15.355 2.929-21.213 8.787ZM26 80V58c0-6.075 2.148-11.26 6.444-15.556C36.739 38.148 41.924 36 48 36c6.075 0 11.26 2.148 15.556 6.444C67.852 46.739 70 51.924 70 58v22H26Z"/>',
  'ReportOutlinedIcon',
);
`},54113:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c15.388 0 25.76 3.648 25.76 3.648C82 14.546 82 23.779 82 23.779v32.575c0 9.17-7.05 15.183-7.05 15.183l-13.53 11.54C55.648 88 48.004 88.001 48 88.001c-7.645 0-13.419-4.924-13.419-4.924L21.05 71.537C14 65.525 14 56.352 14 56.352V23.78c0-9.202 8.185-12.112 8.24-12.131C32.61 8 47.991 8 48 8Zm14.85 24c-1.115 0-2.184.44-2.965 1.22L44.07 49.033l-8.004-7.742a4.196 4.196 0 0 0-2.917-1.173c-2.291 0-4.149 1.818-4.149 4.06 0 1.084.444 2.123 1.232 2.886l9.487 9.177s1.84 1.78 4.428 1.759c0 0 2.587-.02 4.397-1.83L65.814 38.9l.002-.002A4.015 4.015 0 0 0 67 36.058C67 33.818 65.142 32 62.85 32Z"/>',
  'SafeFilledIcon',
);
`},71427:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M48 8c15.388 0 25.76 3.648 25.76 3.648C82 14.546 82 23.779 82 23.779v32.575c0 9.17-7.05 15.183-7.05 15.183l-13.53 11.54C55.647 88.001 48 88.001 48 88.001c-7.645 0-13.419-4.924-13.419-4.924L21.05 71.537C14 65.525 14 56.352 14 56.352V23.78c0-9.202 8.186-12.112 8.24-12.131C32.61 8 47.991 8 48 8Zm0 8c-14.043 0-23.135 3.165-23.167 3.176-2.827.987-2.833 4.543-2.833 4.558v32.568c0 5.502 4.26 9.11 4.26 9.11l13.63 11.537c8.11 6.865 16.22 0 16.22 0L69.74 65.41c4.24-3.59 4.26-9.06 4.26-9.108V23.734c0-3.569-2.833-4.558-2.833-4.558C62.067 16 48 16 48 16Z"/><path d="M67 36.059c0 1.061-.425 2.08-1.183 2.839l-17.273 17.27C46.734 57.979 44.147 58 44.147 58c-2.588.021-4.428-1.759-4.428-1.759l-9.486-9.176A4.016 4.016 0 0 1 29 44.176c0-2.241 1.858-4.059 4.15-4.059 1.092 0 2.14.422 2.917 1.173l8.004 7.743L59.884 33.22A4.196 4.196 0 0 1 62.851 32c2.291 0 4.15 1.817 4.15 4.059Z"/>',
  'SafeOutlinedIcon',
);
`},76564:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M12 32v-4.077c0-6.634 4.756-11.302 4.756-11.302C21.466 12 28.086 12 28.086 12H36a4 4 0 0 1 0 8h-7.914C20 20 20 27.923 20 27.923V32a4 4 0 0 1-8 0ZM67.914 12H60a4 4 0 1 0 0 8h7.914C76 20 76 27.923 76 27.923V32a4 4 0 0 0 8 0v-4.077c0-6.634-4.756-11.302-4.756-11.302C74.534 12 67.914 12 67.914 12ZM84 43.995H12a4 4 0 0 0 0 8h72a4 4 0 1 0 0-8ZM16 60a4 4 0 0 0-4 4v4.077c0 6.634 4.756 11.302 4.756 11.302C21.466 84 28.086 84 28.086 84H36a4 4 0 0 0 0-8h-7.914C20 76 20 68.077 20 68.077V64a4 4 0 0 0-4-4ZM80 60a4 4 0 0 0-4 4v4.077C76 76 67.914 76 67.914 76H60a4 4 0 1 0 0 8h7.914c6.62 0 11.33-4.621 11.33-4.621C84 74.71 84 68.077 84 68.077V64a4 4 0 0 0-4-4Z"/>',
  'ScanOutlinedIcon',
);
`},15761:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M46.48 12c14.253 0 24.34 10.073 24.382 10.115 10.1 10.116 10.099 24.422 10.099 24.422 0 12.371-7.553 21.61-7.553 21.61 6.162 6.022 9.24 8.849 9.278 8.883l.015.014A4.007 4.007 0 0 1 84 79.996 4 4 0 0 1 80.002 84c-1 0-1.962-.375-2.7-1.05l-.014-.014c-3.18-2.92-9.522-9.117-9.564-9.159-9.113 7.297-21.244 7.296-21.244 7.296-14.247 0-24.33-10.065-24.38-10.115C12.025 60.868 12 46.607 12 46.538c0-14.306 10.1-24.423 10.1-24.423C32.177 12.022 46.42 12 46.48 12Zm0 8.007c-.053 0-10.99.02-18.728 7.77 0 0-7.758 7.771-7.758 18.76 0 .061.022 11.01 7.758 18.759 0 0 7.757 7.77 18.729 7.77 0 0 10.844 0 18.548-7.59l.043-.043.138-.137c.062-.062 7.758-7.814 7.758-18.759 0 0 0-10.99-7.758-18.76 0 0-7.758-7.77-18.73-7.77Z"/>',
  'SearchOutlinedIcon',
);
`},38183:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M76.674 44.565a6.337 6.337 0 0 1 9.033-.816c2.184 1.86 2.898 4.962 1.751 7.613L79.81 69.061a5.597 5.597 0 0 0-.04.094l-4.187 10.042C74.368 82.11 71.56 84 68.45 84H27.552c-3.11 0-5.92-1.891-7.134-4.803l-4.186-10.042-.041-.094-7.65-17.699c-1.145-2.651-.431-5.753 1.752-7.613a6.337 6.337 0 0 1 9.034.816l8.67 10.547c.75.913 2.12.97 3.07.267 3.856-2.856 9.5-4.283 16.933-4.283s13.078 1.427 16.934 4.283c.95.703 2.32.646 3.07-.267l8.67-10.547Z"/><path d="M59.032 12c9.753 0 17.66 8.037 17.66 17.952v8.192c-1.413.704-2.667 1.72-3.759 3.048l-5.906 7.185c-.617.75-1.678.94-2.555.525-4.315-2.044-9.73-3.066-16.243-3.066-6.513 0-11.928 1.022-16.243 3.066-.877.416-1.94.225-2.556-.525l-5.904-7.185c-1.209-1.47-2.615-2.557-4.218-3.261v-7.979C19.308 20.037 27.215 12 36.969 12h22.063Z"/>',
  'SeatFilledIcon',
);
`},48733:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M57.683 12c5.464 0 10.129 1.962 13.993 5.888 3.864 3.925 5.795 8.664 5.795 14.215v6.459c2.581-.181 4.871.576 6.87 2.277 3.72 3.166 4.603 7.007 2.651 11.52l-6.856 15.855-.01.022-.011.029-3.747 8.982C74.489 81.749 71.143 84 66.328 84H29.672c-4.814 0-8.16-2.251-10.037-6.753L15.88 68.25l-.004-.01-6.87-15.882c-1.952-4.513-1.066-8.354 2.653-11.52 1.893-1.61 4.046-2.375 6.46-2.299v-6.437c0-5.551 1.932-10.29 5.796-14.215C27.78 13.962 32.444 12 37.908 12h19.775Zm20.27 34.587a1.715 1.715 0 0 0-1.214.644l-9.03 10.98a3.928 3.928 0 0 1-5.81.283c-2.647-2.646-7.28-3.971-13.9-3.971-6.618 0-11.25 1.325-13.897 3.971a3.928 3.928 0 0 1-5.81-.283l-9.031-10.98c-.317-.384-.72-.599-1.212-.644a1.705 1.705 0 0 0-1.306.417c-.685.583-.849 1.29-.49 2.122L23.12 65l.042.096.006.016 3.753 8.998c.514 1.233 1.431 1.849 2.75 1.849h36.658c1.319 0 2.237-.616 2.752-1.85l3.758-9.01.033-.081.017-.04 6.857-15.852c.359-.831.197-1.54-.487-2.122a1.705 1.705 0 0 0-1.307-.416ZM37.907 20.041c-3.278 0-6.078 1.179-8.396 3.534-2.318 2.355-3.476 5.198-3.476 8.528v10.823l5.913 7.19.07-.04c.208-.124.418-.247.633-.365.064-.035.13-.068.194-.102.2-.107.405-.21.612-.312l.105-.053c.23-.112.466-.221.705-.326.08-.036.162-.07.243-.104a23.613 23.613 0 0 1 1.542-.595l.157-.053a26.74 26.74 0 0 1 1.685-.509l.234-.06c.257-.067.518-.13.782-.19l.093-.022c.108-.025.218-.046.327-.07a32.298 32.298 0 0 1 2.23-.398l.415-.059c.431-.057.869-.11 1.314-.155l.118-.01a43.058 43.058 0 0 1 2.704-.174A52.592 52.592 0 0 1 48 46.482c.487 0 .968.008 1.441.021.15.004.297.01.445.016a47.812 47.812 0 0 1 1.53.078c.398.028.79.06 1.177.096l.116.01c.445.045.883.098 1.314.155.14.019.278.04.415.06a35.237 35.237 0 0 1 2.267.406c.091.02.183.036.273.057.05.01.099.023.148.035.25.057.495.118.739.18l.241.061a26.72 26.72 0 0 1 2.53.811l.15.06c.017.005.033.012.049.019.234.091.464.185.692.282l.181.079c.245.108.486.22.723.334.043.02.085.042.128.063.209.102.415.207.618.316l.147.078c.222.121.439.247.653.375.024.015.05.027.073.041l5.506-6.692v-11.32c0-3.33-1.159-6.173-3.477-8.528-2.318-2.355-5.117-3.534-8.396-3.534H37.908Z"/>',
  'SeatOutlinedIcon',
);
`},8557:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M56.148 66.878a3.993 3.993 0 0 0 1.986-2.21 3.985 3.985 0 0 0 .015-2.682 3.957 3.957 0 0 0-1.069-1.614 4.013 4.013 0 0 0-1.33-.806 3.987 3.987 0 0 0-3.127.17c-.55.27-1.112.493-1.688.669-1.159.353-2.386.519-3.682.496a11.835 11.835 0 0 1-3.662-.624 11.278 11.278 0 0 1-1.663-.727 4.001 4.001 0 0 0-3.919.081 3.975 3.975 0 0 0-1.944 3.102 4 4 0 0 0 .25 1.743 3.979 3.979 0 0 0 1.84 2.088c.917.492 1.864.906 2.839 1.24a19.773 19.773 0 0 0 6.12 1.058c2.138.037 4.19-.244 6.154-.844.985-.3 1.944-.68 2.878-1.139l.002-.001ZM82.738 39.339a35.273 35.273 0 0 0-2.33-8.37 35.245 35.245 0 0 0-7.73-11.545 35.326 35.326 0 0 0-11.57-7.715A35.386 35.386 0 0 0 47.46 9c-4.73 0-9.279.903-13.648 2.709a35.327 35.327 0 0 0-11.57 7.715 35.244 35.244 0 0 0-7.73 11.546 35.271 35.271 0 0 0-2.337 8.418 8.394 8.394 0 0 1 6.234-.894c.66.162 1.29.4 1.892.714a27.521 27.521 0 0 1 1.582-5.192 27.36 27.36 0 0 1 6.001-8.962 27.425 27.425 0 0 1 8.982-5.99 27.469 27.469 0 0 1 10.594-2.102c3.67 0 7.202.7 10.593 2.103a27.423 27.423 0 0 1 8.982 5.988 27.364 27.364 0 0 1 6.001 8.963 27.52 27.52 0 0 1 1.59 5.23 8.393 8.393 0 0 1 6.112-.718 8.386 8.386 0 0 1 2 .81Zm-2.116 23.219a8.398 8.398 0 0 1-3.624.093 8.419 8.419 0 0 1-4.23-2.19c-1.333 2.657-3.136 5.118-5.408 7.386-5.495 5.484-12.128 8.226-19.9 8.226a3.987 3.987 0 0 0-3.685 5.504 3.98 3.98 0 0 0 2.907 2.381 4.077 4.077 0 0 0 .779.077c9.974 0 18.488-3.52 25.54-10.558 3.324-3.316 5.864-6.956 7.621-10.92Z"/><path d="M51.846 74.06h-8.771a4.364 4.364 0 0 0-4.369 4.359v4.221A4.364 4.364 0 0 0 43.075 87h8.771a4.364 4.364 0 0 0 4.369-4.36V78.42a4.364 4.364 0 0 0-4.369-4.36ZM4 54.409v-7.762c0-3.417 1.21-6.335 3.632-8.751 2.422-2.417 5.345-3.625 8.77-3.625s6.348 1.208 8.77 3.625c2.421 2.416 3.632 5.334 3.632 8.751v7.762c0 3.418-1.21 6.335-3.632 8.752-2.422 2.416-5.345 3.624-8.77 3.624s-6.348-1.208-8.77-3.624C5.211 60.743 4 57.826 4 54.408Zm7.978 0c0 1.219.432 2.26 1.296 3.122.864.862 1.907 1.293 3.128 1.293 1.222 0 2.264-.431 3.128-1.293.864-.862 1.296-1.903 1.296-3.122v-7.762c0-1.219-.432-2.26-1.296-3.121-.864-.863-1.906-1.294-3.128-1.294-1.222 0-2.264.431-3.128 1.294-.864.862-1.296 1.902-1.296 3.121v7.762Zm54.218 0v-7.762c0-3.417 1.21-6.335 3.632-8.751 2.422-2.417 5.345-3.625 8.77-3.625s6.348 1.208 8.77 3.625C89.789 40.312 91 43.23 91 46.647v7.762c0 3.418-1.21 6.335-3.632 8.752-2.422 2.416-5.345 3.624-8.77 3.624s-6.348-1.208-8.77-3.624c-2.421-2.417-3.632-5.334-3.632-8.752Zm7.978 0c0 1.219.432 2.26 1.296 3.122.863.862 1.906 1.293 3.128 1.293 1.222 0 2.264-.431 3.128-1.293.864-.862 1.296-1.903 1.296-3.122v-7.762c0-1.219-.432-2.26-1.296-3.121-.864-.863-1.906-1.294-3.128-1.294-1.222 0-2.265.431-3.128 1.294-.864.862-1.296 1.902-1.296 3.121v7.762Z"/>',
  'ServiceOutlinedIcon',
);
`},84822:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M58.075 11c7.583 0 13.3 3.312 17.15 9.936l9.813 16.877c3.95 6.791 3.95 13.583 0 20.374l-9.812 16.877C71.374 81.688 65.658 85 58.076 85H37.924c-7.582 0-13.299-3.312-17.15-9.936l-9.813-16.876c-3.949-6.792-3.949-13.584 0-20.376l9.813-16.875C24.626 14.311 30.343 11 37.925 11h20.15ZM48 33c-8.284 0-15 6.716-15 15 0 8.284 6.716 15 15 15 8.284 0 15-6.716 15-15 0-8.284-6.716-15-15-15Z"/>',
  'SettingFilledIcon',
);
`},98624:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M48 33c8.284 0 15 6.716 15 15 0 8.284-6.716 15-15 15-8.284 0-15-6.716-15-15 0-8.284 6.716-15 15-15Zm0 8a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M58.075 11c7.582 0 13.3 3.312 17.15 9.936l9.813 16.877c3.949 6.791 3.949 13.583 0 20.374l-9.812 16.877C71.374 81.688 65.657 85 58.076 85H37.924c-7.582 0-13.299-3.312-17.15-9.936l-9.813-16.876c-3.949-6.792-3.949-13.584 0-20.376l9.813-16.875C24.625 14.311 30.343 11 37.924 11h20.15Zm-20.15 8.089c-4.533 0-7.953 1.983-10.259 5.948l-9.813 16.877c-2.36 4.057-2.36 8.115 0 12.172l9.813 16.876c2.306 3.966 5.726 5.949 10.259 5.95h20.15c4.534 0 7.954-1.983 10.26-5.95l9.812-16.875c2.359-4.058 2.359-8.116 0-12.174l-9.812-16.876c-2.306-3.966-5.726-5.948-10.26-5.948h-20.15Z"/>',
  'SettingOutlinedIcon',
);
`},87353:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M50.982 12.01c.998.043 1.933.226 2.715.454.804.235 2.208.735 3.558 1.804l.235.185L83.67 38.536c5.112 4.361 5.891 12.223 1.291 17.504l.002.002a12.31 12.31 0 0 1-1.24 1.23L57.746 81.347l-.207.193-.221.177A10.316 10.316 0 0 1 43.1 80.5L43.1 80.5a10.582 10.582 0 0 1-2.646-7.01v-8.13c-1.783.623-3.917 1.71-6.764 3.5-.91.572-3.027 2.243-5.396 4.303a98.466 98.466 0 0 0-3.01 2.72c-.423.401-.772.744-1.04 1.017-.254.26-.366.386-.38.402l-.01.012-.01.01c-.534.641-1.447 1.621-2.771 2.389-1.402.812-3.874 1.7-6.768.777-2.768-.882-4.246-2.898-4.902-4.072a10.57 10.57 0 0 1-1.1-3.007c-.515-2.482-.265-5.276-.027-6.865 2.438-16.286 12.161-25.254 16.691-28.497l1.155-.79c4.632-3.023 9.561-4.566 14.234-5.619l.098-9.184c.018-2.298.74-4.857 2.539-6.967A9.869 9.869 0 0 1 50.55 12l.432.01Z"/>',
  'ShareFilledIcon',
);
`},12717:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M50.982 12.01c.998.043 1.933.226 2.715.454.804.235 2.208.735 3.558 1.804l.235.185L83.67 38.536c5.112 4.361 5.891 12.223 1.291 17.504l.002.002a12.31 12.31 0 0 1-1.24 1.23L57.746 81.347l-.207.193-.221.177A10.316 10.316 0 0 1 43.1 80.5L43.1 80.5a10.582 10.582 0 0 1-2.646-7.01v-8.13c-1.783.623-3.917 1.71-6.764 3.5-.91.572-3.027 2.243-5.396 4.303a98.466 98.466 0 0 0-3.01 2.72c-.423.401-.772.744-1.04 1.017-.254.26-.366.386-.38.402l-.01.012-.01.01c-.534.641-1.447 1.621-2.771 2.389-1.402.812-3.874 1.7-6.768.777-2.768-.882-4.246-2.898-4.902-4.072a10.57 10.57 0 0 1-1.1-3.007c-.515-2.482-.265-5.276-.027-6.865 2.438-16.286 12.161-25.254 16.691-28.497l1.155-.79c4.632-3.022 9.561-4.566 14.234-5.619l.098-9.184c.018-2.298.74-4.857 2.539-6.967A9.869 9.869 0 0 1 50.55 12l.432.01ZM11.833 66.459a4.056 4.056 0 0 0-.134.15c.042-.05.09-.098.134-.15ZM48.316 35.45c0 1.521-1.431 3.255-2.994 3.556l-2.182.44c-5.021 1.065-9.558 2.461-13.603 5.356l-.696.518c-3.713 2.872-10.791 9.997-12.66 22.479l-.064.492c-.29 2.437-.127 5.58 1.482 3.871l.172-.195c1.503-1.816 7.89-7.48 11.14-9.727l.608-.402c5.777-3.631 10.186-5.498 15.193-5.422 3.152.048 3.74 2.639 3.74 4.367V73.49c0 .538.201 1.059.565 1.47.8.904 2.176 1.069 3.178.416l.195-.142 26.078-24.168a4.21 4.21 0 0 0 .537-.514c1.426-1.636 1.294-4.015-.236-5.5l-.324-.286-26.068-23.979c-.43-.34-1.268-.558-1.827-.558-1.321 0-2.097 1.054-2.097 2.314l-.137 12.907Z"/>',
  'ShareOutlinedIcon',
);
`},12884:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M39.115 8.1a4 4 0 1 1 1.77 7.8C26.635 19.135 16 31.886 16 47.11c0 17.673 14.327 32 32 32 17.673 0 32-14.327 32-32 0-.24.022-.476.063-.704A4.024 4.024 0 0 1 80 45.7c0-12.646-7.336-23.586-18-28.784v28.784c0 .166-.012.33-.031.49.02.303.031.609.031.917 0 7.732-6.268 14-14 14s-14-6.268-14-14 6.268-14 14-14c2.147 0 4.181.484 6 1.348v-18.03c0-5.002 4.982-9.486 10.39-7.219l.257.113.643.301C78.717 16.067 88 29.796 88 45.701c0 .24-.023.475-.064.704.041.228.064.463.064.704 0 22.09-17.909 40-40 40s-40-17.91-40-40C8 28.067 21.301 12.142 39.115 8.1ZM48 41.108a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z"/>',
  'ShowOutlinedIcon',
);
`},64466:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M32 80V26.383l-9.033 9.984A4 4 0 1 1 17.034 31l16-17.685A4 4 0 0 1 40 16v64a4 4 0 0 1-8 0ZM60 12a4 4 0 0 0-4 4v64a4 4 0 0 0 6.966 2.684l16-17.685a4 4 0 1 0-5.932-5.367L64 69.617V16a4 4 0 0 0-4-4Z"/>',
  'SortOutlinedIcon',
);
`},60727:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M48 8C25.9 8 8 25.9 8 48s17.9 40 40 40 40-17.9 40-40S70.1 8 48 8Zm17 33.6L46.6 60c-1.5 1.5-4.1 1.5-5.6 0L31 50c-1.5-1.5-1.5-4.1 0-5.6l.1-.1c1.5-1.5 4.1-1.5 5.6 0l7.1 7.1L59.3 36c1.6-1.6 4.1-1.6 5.7 0 1.5 1.5 1.5 4.1 0 5.6Z"/>',
  'SuccessCircleFilledIcon',
);
`},58658:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M48 8c11.046 0 20.474 3.905 28.284 11.716C84.094 27.526 88 36.954 88 48s-3.905 20.474-11.716 28.284C68.474 84.094 59.046 88 48 88s-20.474-3.905-28.284-11.716C11.906 68.474 8 59.046 8 48s3.905-20.474 11.716-28.284C27.526 11.906 36.954 8 48 8Zm0 8c-8.837 0-16.379 3.124-22.627 9.373C19.124 31.62 16 39.163 16 48s3.124 16.379 9.373 22.627C31.62 76.876 39.163 80 48 80s16.379-3.124 22.627-9.373C76.876 64.38 80 56.837 80 48s-3.124-16.379-9.373-22.627C64.38 19.124 56.837 16 48 16Zm18.498 23.317a4 4 0 0 1-1.14 2.798l-.003.002-16.65 17.016c-1.163 1.189-2.576 1.79-4.239 1.804-1.663.014-3.085-.564-4.268-1.733l-9.145-9.043a4 4 0 0 1 5.624-5.69l7.716 7.63 15.245-15.58a4.001 4.001 0 0 1 6.86 2.796Z"/>',
  'SuccessCircleOutlinedIcon',
);
`},57433:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m27.964 44.692 12.322 12.13 27.75-27.469c1.803-1.804 4.808-1.804 6.612 0a4.6 4.6 0 0 1 0 6.517L43.592 66.647c-1.803 1.804-4.809 1.804-6.612 0L21.352 51.308a4.6 4.6 0 0 1 0-6.516c1.804-1.805 4.709-1.905 6.612-.1Z"/>',
  'SuccessOutlinedIcon',
);
`},15249:function(n,e){e.Z=`.bui-svg-icon {
  display: inline-flex;
  flex-shrink: 0;
  user-select: none;
  width: 1em;
  height: 1em;
  background-size: cover;

  &.icon-size-small {
    font-size: 16px;
  }

  &.icon-size-medium {
    font-size: 20px;
  }

  &.icon-size-large {
    font-size: 24px;
  }
}

svg.bui-svg-icon {
  fill: currentcolor;
  transition: fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;
}
`},79362:function(n,e){e.Z=`/* eslint-disable no-console */
import clsx from 'clsx';
import * as React from 'react';
import { cssVarToValue } from '@bifrostui/utils';
import { ISvgIconProps } from '../../SvgIcon.types';
import './SvgIcon.less';

const classes = {
  root: 'bui-svg-icon',
};

function SvgIcon(props: ISvgIconProps, ref) {
  const {
    className,
    children,
    component: Component = 'div',
    color,
    htmlColor,
    size,
    titleAccess,
    viewBox = '0 0 96 96',
    style,
    ...rest
  } = props;

  const colorMap = {
    light: 'var(--bui-color-bg-view)',
    dark: 'var(--bui-color-fg-default)',
    neutral: 'var(--bui-color-fg-subtle)',
    primary: 'var(--bui-color-primary)',
    info: 'var(--bui-color-info)',
    danger: 'var(--bui-color-danger)',
    success: 'var(--bui-color-success)',
    warning: 'var(--bui-color-warning)',
    disabled: 'var(--bui-color-fg-disabled)',
  };

  const svgColor = colorMap[color] || htmlColor || style?.color;

  if (
    Component !== 'svg' &&
    !svgColor &&
    typeof children === 'string' &&
    !/fill/.test(children)
  ) {
    console.warn(
      'Inherit Bui icon color is not available in Miniapp(<div>). You may need to specify one.',
    );
  }

  if (Component === 'svg') {
    if (typeof children === 'string') {
      // \u4F20\u5165string\uFF0Csvg dom\u6A21\u5F0F\uFF0C\u4F7F\u7528dangerouslySetInnerHTML
      return (
        <Component
          ref={ref}
          className={clsx(classes.root, className, {
            [\`icon-size-\${size}\`]: size,
          })}
          aria-hidden={titleAccess ? undefined : true}
          role={titleAccess ? 'img' : undefined}
          focusable="false"
          viewBox={viewBox}
          color={svgColor}
          dangerouslySetInnerHTML={{
            __html: titleAccess
              ? \`<title>\${titleAccess}</title>\${children}\`
              : children,
          }}
          style={style}
          {...rest}
        />
      );
    }
    // \u4F20\u5165ReactNode\uFF0C\u76F4\u63A5\u4E22\u8FDBchildren
    return (
      <Component
        ref={ref}
        className={clsx(classes.root, className, {
          [\`icon-size-\${size}\`]: size,
        })}
        aria-hidden={titleAccess ? undefined : true}
        role={titleAccess ? 'img' : undefined}
        focusable="false"
        viewBox={viewBox}
        color={svgColor || htmlColor}
        style={style}
        {...rest}
      >
        {titleAccess ? <title>{titleAccess}</title> : null}
        {children}
      </Component>
    );
  }
  if (typeof children === 'string') {
    const parsedSvgColor =
      cssVarToValue({
        cssVar: svgColor,
      }) || svgColor;

    // div\u80CC\u666F\u8272\u6A21\u5F0F\uFF0C\u7EC4\u88C5data:image/svg+xml\u585E\u8FDB\u5185\u8054\u6837\u5F0F
    return (
      <Component
        ref={ref}
        className={clsx(classes.root, className, {
          [\`icon-size-\${size}\`]: size,
        })}
        aria-hidden={titleAccess ? undefined : true}
        aria-label={titleAccess}
        role={titleAccess ? 'img' : undefined}
        style={{
          ...style,
          backgroundImage: \`url("data:image/svg+xml,\${encodeURIComponent(
            \`<svg viewBox='\${viewBox}' xmlns='http://www.w3.org/2000/svg' \${
              parsedSvgColor ? \`fill='\${parsedSvgColor}'\` : ''
            }>\${children}</svg>\`,
          )}")\`,
        }}
        {...rest}
      />
    );
  }
  return null;
}

export default React.forwardRef(SvgIcon);
`},32247:function(n,e){e.Z=`export { default } from './SvgIcon';
`},8455:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M33.156 33.017c3.164-3.165 8.286-3.174 11.44-.02s3.147 8.276-.018 11.44c-3.164 3.164-8.286 3.173-11.44.02-3.154-3.154-3.146-8.276.018-11.44Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M44.693 10.15c8.226.087 14.048 5.897 14.065 5.913l21.329 21.329C85.977 43.282 86 51.602 86 51.669c0 8.347-5.89 14.255-5.913 14.278L65.949 80.085C60.039 85.994 51.684 86 51.67 86c-8.363 0-14.278-5.915-14.278-5.915L16.064 58.756c-5.795-5.795-5.912-13.979-5.913-14.065L10 30.404c-.09-8.461 5.876-14.453 5.913-14.49C21.88 9.947 30.3 9.998 30.404 10l14.289.15Zm-14.375 7.926c-5.074-.053-8.668 3.523-8.693 3.548-3.573 3.572-3.548 8.613-3.547 8.693l.15 14.29c.051 4.906 3.496 8.386 3.547 8.437l21.33 21.33c3.549 3.548 8.568 3.548 8.568 3.548 4.97-.001 8.496-3.481 8.563-3.548l14.14-14.137c3.548-3.548 3.55-8.568 3.55-8.568 0-4.973-3.489-8.503-3.55-8.565l-21.33-21.33c-3.47-3.47-8.366-3.547-8.438-3.548l-14.29-.15Z"/>',
  'TagOutlinedIcon',
);
`},81532:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M49.978 86c6.279 0 10.174-4.87 10.174-4.87 3.875-4.848 2.459-10.856 2.445-10.914L59.835 58.69h12.152c6.898 0 10.806-5.623 10.806-5.623 3.907-5.623 1.436-11.992 1.436-11.992l-8.083-20.832C72.192 10.053 61.19 10 61.078 10H23.105c-5.014 0-8.559 3.507-8.559 3.507C11.001 17.013 11 21.971 11 21.971v25.864c0 4.495 3.215 7.675 3.215 7.675 3.209 3.173 7.743 3.18 7.76 3.18 8.4 0 11.442 7.743 11.442 7.743l4.472 11.386C41.103 85.999 49.978 86 49.978 86Z"/>',
  'ThumbDownFilledIcon',
);
`},47142:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M49.978 86c6.279 0 10.174-4.87 10.174-4.87 3.875-4.848 2.459-10.856 2.445-10.914L59.835 58.69h12.152c6.898 0 10.806-5.623 10.806-5.623 3.907-5.623 1.436-11.992 1.436-11.992l-8.083-20.832C72.192 10.053 61.19 10 61.078 10H23.105c-5.014 0-8.559 3.507-8.559 3.507C11.001 17.013 11 21.971 11 21.971v25.864c0 4.495 3.213 7.673 3.215 7.675 3.209 3.173 7.743 3.18 7.76 3.18 8.4 0 11.442 7.743 11.442 7.743l4.472 11.386C41.103 85.999 49.978 86 49.978 86Zm0-7.98a4.9 4.9 0 0 1-4.567-3.09L40.939 63.54c-3.04-7.736-10.571-12.832-18.963-12.832-1.605 0-2.906-1.287-2.906-2.874V21.971c0-2.204 1.806-3.99 4.035-3.99h37.973c3.34 0 6.337 2.037 7.534 5.122l8.083 20.832c1.267 3.266-1.171 6.774-4.708 6.774H55.75c-3.126 0-5.432 2.886-4.711 5.894l3.704 15.455c.729 3.042-1.604 5.961-4.766 5.961Z"/>',
  'ThumbDownOutlinedIcon',
);
`},80258:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M49.978 10c6.279 0 10.174 4.87 10.174 4.87 3.875 4.848 2.459 10.856 2.445 10.914L59.835 37.31h12.152c6.898 0 10.806 5.623 10.806 5.623 3.907 5.623 1.436 11.992 1.436 11.992l-8.083 20.832C72.192 85.947 61.19 86 61.078 86H23.105c-5.014 0-8.559-3.507-8.559-3.507C11.001 78.987 11 74.029 11 74.029V48.165c0-4.495 3.215-7.675 3.215-7.675 3.209-3.173 7.743-3.18 7.76-3.18 8.4 0 11.442-7.743 11.442-7.743l4.472-11.386C41.103 10.001 49.978 10 49.978 10Z"/>',
  'ThumbUpFilledIcon',
);
`},53070:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M49.978 10c6.279 0 10.174 4.87 10.174 4.87 3.875 4.848 2.459 10.856 2.445 10.914L59.835 37.31h12.152c6.898 0 10.806 5.623 10.806 5.623 3.907 5.623 1.436 11.992 1.436 11.992l-8.083 20.832C72.192 85.947 61.19 86 61.078 86H23.105c-5.014 0-8.559-3.507-8.559-3.507C11.001 78.987 11 74.029 11 74.029V48.165c0-4.495 3.213-7.673 3.215-7.675 3.209-3.173 7.743-3.18 7.76-3.18 8.4 0 11.442-7.743 11.442-7.743l4.472-11.386C41.103 10.001 49.978 10 49.978 10Zm0 7.98a4.9 4.9 0 0 0-4.567 3.09L40.939 32.46c-3.04 7.736-10.571 12.832-18.963 12.832-1.605 0-2.906 1.287-2.906 2.874v25.864c0 2.204 1.806 3.99 4.035 3.99h37.973c3.34 0 6.337-2.037 7.534-5.122l8.083-20.832c1.267-3.266-1.171-6.774-4.708-6.774H55.75c-3.126 0-5.432-2.886-4.711-5.894l3.704-15.454c.729-3.044-1.604-5.962-4.766-5.963Z"/>',
  'ThumbUpOutlinedIcon',
);
`},85103:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.091 0 40 17.909 40 40S70.091 88 48 88 8 70.091 8 48 25.909 8 48 8Zm0 14.486a4 4 0 0 0-4 4V49.96a5 5 0 0 0 5 5h18.85a4 4 0 0 0 0-8H52V26.486a4 4 0 0 0-4-4Z"/>',
  'TimeFilledIcon',
);
`},46102:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M48 88c-11.046 0-20.474-3.905-28.284-11.716C11.906 68.474 8 59.046 8 48s3.905-20.474 11.716-28.284C27.526 11.906 36.954 8 48 8s20.474 3.905 28.284 11.716C84.094 27.526 88 36.954 88 48s-3.905 20.474-11.716 28.284C68.474 84.094 59.046 88 48 88Zm0-8c8.837 0 16.379-3.125 22.627-9.373C76.875 64.379 80 56.837 80 48s-3.125-16.38-9.373-22.628C64.379 19.124 56.837 16 48 16s-16.38 3.124-22.628 9.372C19.124 31.62 16 39.163 16 48c0 8.836 3.124 16.379 9.372 22.627C31.62 76.875 39.163 80 48 80Z"/><path d="M44 26.486a4 4 0 0 1 8 0V46.96h15.85a4 4 0 0 1 0 8H49a5 5 0 0 1-5-5V26.486Z"/>',
  'TimeOutlinedIcon',
);
`},58291:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<g opacity=".9"><path fill-rule="evenodd" clip-rule="evenodd" d="M48.037 18c5.645 0 9.655 4.035 9.655 4.035L82.915 47.41c5.065 5.097 2.37 11.79 2.357 11.822-2.704 6.674-9.785 6.713-9.868 6.713H72.89v8.842c0 6.279-4.357 10.725-4.388 10.757C64.132 89.98 57.961 90 57.908 90H38.166c-6.18 0-10.558-4.421-10.593-4.456-4.387-4.456-4.388-10.757-4.388-10.757v-8.842H20.67c-7.117 0-9.845-6.654-9.868-6.713-2.72-6.712 2.357-11.822 2.357-11.822l25.223-25.376C42.39 18.002 48.032 18 48.037 18Zm3.863 9.64a5.457 5.457 0 0 0-7.8 0L18.739 53.325c-1.57 1.591-.468 4.33 1.744 4.33h8.936c1.02 0 1.847.845 1.847 1.887v15.498c0 3.844 3.048 6.96 6.81 6.961h19.852c3.76 0 6.81-3.117 6.81-6.96V59.54c0-1.043.826-1.888 1.846-1.888h8.936c2.21 0 3.313-2.738 1.743-4.329L51.9 27.641Z"/><path d="M76 6a4 4 0 0 1 0 8H20a4 4 0 1 1 0-8h56Z"/></g>',
  'TopOutlinedIcon',
);
`},33769:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c11.046 0 20.474 3.905 28.284 11.716C84.094 27.526 88 36.954 88 48s-3.905 20.474-11.716 28.284C68.474 84.094 59.046 88 48 88H20.134c-3.086 0-5.321-1.375-6.705-4.122-1.348-2.675-1.172-5.259.527-7.752l2.44-3.58C10.8 65.465 8 57.283 8 48c0-11.046 3.905-20.474 11.716-28.284C27.526 11.906 36.954 8 48 8Zm12.499 16.097c-2.157-.487-4.293.903-4.77 3.103l-1.517 7h-8.807l1.136-5.238c.477-2.2-.885-4.379-3.042-4.865-2.157-.487-4.293.903-4.77 3.103l-1.517 7H30c-2.209 0-4 1.827-4 4.08 0 2.254 1.79 4.08 4 4.08h5.443l-2.21 10.2H27c-2.209 0-4 1.828-4 4.08 0 2.254 1.79 4.08 4 4.08h4.464l-1.37 6.318c-.476 2.2.886 4.379 3.043 4.865 2.157.487 4.291-.903 4.768-3.103l1.751-8.08h8.808l-1.37 6.318c-.476 2.2.886 4.379 3.043 4.865 2.157.487 4.291-.903 4.768-3.103l1.751-8.08H65c2.21 0 4-1.826 4-4.08 0-2.252-1.791-4.08-4-4.08h-6.574l5.115-23.598c.477-2.2-.885-4.379-3.042-4.865ZM52.443 42.36l-2.21 10.2h-8.807l2.21-10.2h8.807ZM69.5 33.69c-2.485 0-4.5 2.056-4.5 4.59 0 2.535 2.015 4.59 4.5 4.59s4.5-2.055 4.5-4.59c0-2.534-2.015-4.59-4.5-4.59Z"/>',
  'TopicFilledIcon',
);
`},2118:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M84 58.017v4.327c0 5.453-1.948 10.095-5.844 13.928C74.274 80.09 69.582 82 64.08 82H31.921c-5.503 0-10.2-1.928-14.089-5.784C13.944 72.36 12 67.707 12 62.255v-28.51c0-5.452 1.927-10.102 5.78-13.95C21.65 15.93 26.336 14 31.839 14h4.367a4.015 4.015 0 0 1 3.081 1.444 3.982 3.982 0 0 1 .733 1.359 3.945 3.945 0 0 1 .153 1.533 3.97 3.97 0 0 1-.285 1.124 3.943 3.943 0 0 1-1.468 1.772 4.01 4.01 0 0 1-2.214.666h-4.367c-3.29 0-6.09 1.153-8.399 3.459-2.312 2.309-3.468 5.105-3.468 8.388v28.51c0 3.272 1.166 6.065 3.5 8.378 2.332 2.313 5.15 3.47 8.45 3.47h32.158c3.313 0 6.133-1.146 8.462-3.436 2.325-2.288 3.488-5.062 3.488-8.323v-4.327a3.905 3.905 0 0 1 .672-2.194 3.936 3.936 0 0 1 1.1-1.09 3.998 3.998 0 0 1 2.213-.665 4.044 4.044 0 0 1 1.526.3 3.987 3.987 0 0 1 2.156 2.138A3.94 3.94 0 0 1 84 58.017ZM54.74 14h19.97c2.088 0 3.878.739 5.369 2.216 1.49 1.477 2.236 3.25 2.236 5.32v19.786a3.905 3.905 0 0 1-.672 2.194 3.941 3.941 0 0 1-1.435 1.289 4.033 4.033 0 0 1-2.27.447 4.01 4.01 0 0 1-2.69-1.425 3.944 3.944 0 0 1-.885-2.118 3.935 3.935 0 0 1-.019-.387v-13.84L53.852 47.785a3.996 3.996 0 0 1-3.21 1.138 4.005 4.005 0 0 1-2.923-1.736 3.925 3.925 0 0 1 .495-4.986l20.493-20.304H54.74a4.044 4.044 0 0 1-1.525-.3 3.975 3.975 0 0 1-2.384-2.879 3.878 3.878 0 0 1 0-1.54 3.945 3.945 0 0 1 2.752-3.009A4.003 4.003 0 0 1 54.74 14Z"/>',
  'TranspondOutlinedIcon',
);
`},80071:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 38.262a3.955 3.955 0 0 1 2.304.737c.223.16.43.34.616.541.15.104.295.218.438.34l9.998 8.55a3.998 3.998 0 0 1 1.042 1.38 4.045 4.045 0 0 1 .293 2.48 4.109 4.109 0 0 1-.227.755 4.045 4.045 0 0 1-.866 1.307 3.948 3.948 0 0 1-.605.502 4.036 4.036 0 0 1-1.44.601 3.925 3.925 0 0 1-.78.077 3.962 3.962 0 0 1-2.01-.548 4.003 4.003 0 0 1-.575-.409l-4.193-3.586v29.982a4.08 4.08 0 0 1-.472 1.9 4.005 4.005 0 0 1-.698.948 4.052 4.052 0 0 1-.605.502 4.013 4.013 0 0 1-1.828.66 3.967 3.967 0 0 1-3.713-1.772 4.005 4.005 0 0 1-.655-1.843 4.08 4.08 0 0 1-.02-.395V50.989l-4.194 3.587a3.985 3.985 0 0 1-2.975.937 3.95 3.95 0 0 1-2.143-.896 3.961 3.961 0 0 1-1.157-1.572 4.017 4.017 0 0 1-.304-1.542 4.046 4.046 0 0 1 1.412-3.073l9.999-8.55a5.59 5.59 0 0 1 .44-.34 3.997 3.997 0 0 1 1.326-.945A3.96 3.96 0 0 1 48 38.262Z"/><path d="M48 10c12.395 0 19.802 5.414 22.22 16.242C80.74 29.092 86 35.077 86 44.196v.092c0 5.129-1.802 9.495-5.405 13.097-3.588 3.586-7.922 5.38-13.005 5.38h-2.587a3.974 3.974 0 0 1-3.089-1.474 4.007 4.007 0 0 1-.734-1.386 4.083 4.083 0 0 1-.154-1.564 4.138 4.138 0 0 1 .285-1.148 4.025 4.025 0 0 1 2.912-2.41 3.948 3.948 0 0 1 .78-.077h2.587c2.89 0 5.35-1.015 7.38-3.045 2.027-2.026 3.04-4.484 3.04-7.373v-.092c0-5.099-3.436-8.528-10.309-10.289-2.86-.732-4.59-2.567-5.192-5.504C61.094 21.507 56.258 18.06 48 18.06s-13.094 3.448-14.509 10.344c-.602 2.937-2.333 4.772-5.192 5.504-6.872 1.76-10.309 5.19-10.309 10.29v.091c0 2.89 1.013 5.347 3.04 7.373 2.03 2.03 4.49 3.045 7.38 3.045h2.587a3.939 3.939 0 0 1 1.53.307 4.047 4.047 0 0 1 .69.372 4.022 4.022 0 0 1 1.699 2.564 4.138 4.138 0 0 1 .058 1.18 4.11 4.11 0 0 1-.285 1.148 4 4 0 0 1-.603 1.014 4.001 4.001 0 0 1-3.089 1.474H28.41c-5.083 0-9.418-1.794-13.006-5.38C11.801 53.783 10 49.417 10 44.288v-.092c0-9.119 5.26-15.103 15.78-17.954C28.198 15.414 35.605 10 48 10Z"/>',
  'UploadOutlinedIcon',
);
`},89739:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M37.125 27.207c7.329 0 13.27 5.941 13.27 13.27 0 4.258-2.007 8.047-5.126 10.475 1.945 1.13 3.27 2.4 3.27 2.4 2.29 2.2 3.54 5.084 3.55 5.109a4 4 0 1 1-7.345 3.168v-.002c-.611-1.415-1.748-2.506-1.748-2.506-1.154-1.109-2.673-1.714-2.673-1.714-1.519-.604-3.166-.61-3.198-.61-1.657 0-3.185.605-3.2.61-1.518.605-2.672 1.714-2.672 1.714-1.136 1.091-1.747 2.506-1.747 2.506a4 4 0 1 1-7.347-3.166c1.247-2.892 3.54-5.098 3.552-5.11 1.066-1.023 2.282-1.827 3.276-2.393a13.247 13.247 0 0 1-5.131-10.481c0-7.329 5.94-13.27 13.269-13.27Zm0 8a5.27 5.27 0 1 0 0 10.54 5.27 5.27 0 0 0 0-10.54Z"/><path d="M70.38 50.93a4 4 0 1 1 0 8h-6.855a4 4 0 1 1 0-8h6.856ZM70.38 37.072a4 4 0 1 1 0 8H58.5a4 4 0 0 1 0-8h11.88Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M68 12s8.285 0 14.143 5.857c0 0 5.857 5.859 5.857 14.143v32s0 8.285-5.857 14.143c0 0-5.859 5.857-14.143 5.857H28s-8.285 0-14.143-5.857C13.857 78.143 8 72.284 8 64V32s0-8.285 5.857-14.143c0 0 5.859-5.857 14.143-5.857h40Zm-40 8s-4.97 0-8.484 3.516c0 0-3.516 3.514-3.516 8.484v32s0 4.97 3.516 8.484c0 0 3.513 3.516 8.484 3.516h40s4.97 0 8.484-3.516C76.49 72.48 80 68.968 80 64V32s0-4.97-3.516-8.484c0 0-3.513-3.516-8.484-3.516H28Z"/>',
  'VerificationOutlinedIcon',
);
`},19166:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M68 12s8.285 0 14.143 5.857c0 0 5.857 5.859 5.857 14.143v32s0 8.285-5.857 14.143c0 0-5.859 5.857-14.143 5.857H28s-8.285 0-14.143-5.857C13.857 78.143 8 72.284 8 64V32s0-8.285 5.857-14.143c0 0 5.859-5.857 14.143-5.857h40Zm-40 8s-4.97 0-8.484 3.516c0 0-3.516 3.514-3.516 8.484v32s0 4.97 3.516 8.484c0 0 3.513 3.516 8.484 3.516h40s4.97 0 8.484-3.516C76.49 72.48 80 68.968 80 64V32s0-4.97-3.516-8.484c0 0-3.513-3.516-8.484-3.516H28Zm17.147 13.435c2.22.086 4.147 1.193 4.166 1.204l9.603 5.543c1.934 1.117 3.125 3.008 3.125 3.008C63.429 45.394 63.43 48 63.43 48c0 2.578-1.36 4.763-1.389 4.81-1.18 1.874-3.091 2.989-3.125 3.008l-9.603 5.543c-1.931 1.115-4.158 1.203-4.166 1.204-2.605.1-4.862-1.204-4.862-1.204-2.256-1.303-3.472-3.607-3.472-3.607-1.042-1.976-1.041-4.211-1.041-4.211V42.457c0-2.225 1.032-4.195 1.04-4.21 1.205-2.286 3.434-3.586 3.473-3.608 2.257-1.303 4.862-1.204 4.862-1.204Zm.166 8.131a1.028 1.028 0 0 0-1.541.891v11.086a1.029 1.029 0 0 0 1.54.89l3.145-1.814.484-.281 5.975-3.447a1.029 1.029 0 0 0 0-1.782l-5.975-3.447-.484-.281-3.145-1.815Z"/>',
  'VideoOutlinedIcon',
);
`},17724:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 15c14.773 0 27.994 8.702 37.005 22.44 3.993 6.06 3.993 15.06 0 21.12C75.94 72.298 62.773 81 48 81c-14.715 0-27.937-8.702-37.002-22.44-3.997-6.06-3.997-15.06 0-21.12C20.063 23.702 33.232 15 48 15Zm0 15c-9.94 0-18 8.059-18 18s8.06 18 18 18c9.941 0 18-8.059 18-18s-8.059-18-18-18Zm0 8c5.523 0 10 4.477 10 10s-4.477 10-10 10-10-4.477-10-10 4.477-10 10-10Z"/>',
  'ViewFilledIcon',
);
`},81153:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M37.996 17.12c.039-.04 4.614-4.879 10.83-2.427 0 0 6.244 2.462 6.244 9.162v48.362s-.001 6.701-6.244 9.164c-.072.028-6.269 2.433-10.83-2.43L25.551 65.685h-5.729s-4.897 0-8.36-3.457c0 0-3.462-3.457-3.462-8.345V42.189c0-.073.027-4.913 3.463-8.344.015-.015 3.474-3.457 8.36-3.457h5.728l12.445-13.267Zm45.992 15.471A4.01 4.01 0 0 1 88 36.597a4.003 4.003 0 0 1-1.055 2.707l-8.02 8.735 8.02 8.734a4.004 4.004 0 0 1-2.957 6.713 4.018 4.018 0 0 1-2.959-1.299l-7.547-8.218-7.546 8.218a4.017 4.017 0 0 1-6.973-2.707c0-1.002.376-1.968 1.055-2.707l8.021-8.734-8.021-8.735a4.003 4.003 0 0 1 2.959-6.713c1.124 0 2.197.472 2.957 1.3l7.548 8.22 7.545-8.219a4.02 4.02 0 0 1 2.961-1.3Z"/>',
  'VolumeMuteFilledIcon',
);
`},56337:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M37.996 17.12c.039-.04 4.614-4.879 10.83-2.427 0 0 6.244 2.462 6.244 9.162v48.362s-.001 6.701-6.244 9.164c-.072.028-6.269 2.433-10.83-2.43L25.551 65.685h-5.729s-4.897 0-8.36-3.457c0 0-3.462-3.457-3.462-8.345V42.189c0-.073.027-4.913 3.463-8.344.015-.015 3.474-3.457 8.36-3.457h5.728l12.445-13.267Zm7.881 5.024c-.029-.011-1.177-.449-2.024.453L29.031 38.4h-9.209s-3.796 0-3.797 3.79v11.693s.001 3.79 3.797 3.79h9.21l14.821 15.803c.012.013.866.91 2.024.454 0 0 1.166-.462 1.166-1.713V23.855c0-.037-.018-1.258-1.166-1.71Zm38.111 10.447A4.01 4.01 0 0 1 88 36.597a4.003 4.003 0 0 1-1.055 2.707l-8.02 8.735 8.02 8.734a4.004 4.004 0 0 1-2.957 6.713 4.018 4.018 0 0 1-2.959-1.299l-7.547-8.218-7.546 8.218a4.017 4.017 0 0 1-6.973-2.707c0-1.002.376-1.968 1.055-2.707l8.021-8.734-8.021-8.735a4.003 4.003 0 0 1 2.959-6.713c1.124 0 2.197.472 2.957 1.3l7.548 8.22 7.545-8.219a4.02 4.02 0 0 1 2.961-1.3Z"/>',
  'VolumeMuteOutlinedIcon',
);
`},23732:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M37.9 17.123s4.575-4.893 10.797-2.43c.076.03 6.221 2.504 6.221 9.164v48.361c0 .088-.042 6.716-6.223 9.162-.079.031-6.25 2.431-10.795-2.428L25.494 65.685h-5.71c-.062 0-4.903-.023-8.333-3.457-.036-.037-3.45-3.482-3.451-8.344V42.191s0-4.89 3.451-8.346c.01-.01 3.458-3.457 8.332-3.457h5.711L37.9 17.123ZM66.207 62.88c.992 0 1.948.37 2.684 1.037l9.705 8.797a4.01 4.01 0 0 1-2.686 6.977c-.992 0-1.948-.37-2.683-1.038l-.004-.001-9.698-8.793-.003-.002a4.01 4.01 0 0 1 2.685-6.977ZM84 44.048c2.21 0 4 1.794 4 4.006a4.003 4.003 0 0 1-4 4.006H69.764c-2.21 0-4-1.794-4-4.006a4.003 4.003 0 0 1 4-4.006H84Zm-8.09-26.035c2.209 0 4 1.794 4 4.006a4.01 4.01 0 0 1-1.314 2.97l-9.705 8.8a3.997 3.997 0 0 1-2.684 1.035c-2.21 0-4-1.794-4-4.006 0-1.132.477-2.21 1.315-2.969l9.705-8.799a3.997 3.997 0 0 1 2.683-1.037Z"/>',
  'VolumeUpFilledIcon',
);
`},74868:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M37.9 17.123s4.575-4.893 10.797-2.43c.076.03 6.221 2.504 6.221 9.164v48.361c0 .088-.042 6.716-6.223 9.162-.079.031-6.25 2.431-10.795-2.428L25.494 65.685h-5.71c-.062 0-4.903-.023-8.333-3.457-.036-.037-3.45-3.482-3.451-8.344V42.191s0-4.89 3.451-8.346c.01-.01 3.458-3.457 8.332-3.457h5.711L37.9 17.123ZM66.207 62.88c.992 0 1.948.37 2.684 1.037l9.705 8.797a4.01 4.01 0 0 1-2.686 6.977c-.992 0-1.948-.37-2.683-1.038l-.004-.001-9.698-8.793-.003-.002a4.01 4.01 0 0 1 2.685-6.977ZM45.756 22.144c-.034-.013-1.174-.445-2.016.455L28.963 38.402h-9.18c-.053 0-3.783.027-3.783 3.789v11.693c0 .053.027 3.789 3.783 3.79h9.18L43.74 73.475c.023.024.87.906 2.016.453 0 0 1.161-.46 1.162-1.711V23.857s0-1.253-1.162-1.713ZM84 44.048c2.21 0 4 1.794 4 4.006a4.003 4.003 0 0 1-4 4.006H69.764c-2.21 0-4-1.794-4-4.006a4.003 4.003 0 0 1 4-4.006H84Zm-8.09-26.035c2.209 0 4 1.794 4 4.006a4.01 4.01 0 0 1-1.314 2.97l-9.705 8.8a3.997 3.997 0 0 1-2.684 1.035c-2.21 0-4-1.794-4-4.006 0-1.132.477-2.21 1.315-2.969l9.705-8.799a3.997 3.997 0 0 1 2.683-1.037Z"/>',
  'VolumeUpOutlinedIcon',
);
`},74973:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M66.053 12c8.284 0 14.11 5.803 14.11 5.803C85.998 23.616 86 31.9 86 31.9v32.104c0 8.284-5.826 14.135-5.826 14.135C74.348 83.989 66.086 84 66.053 84H29.986c-8.284 0-14.136-5.857-14.136-5.857C10 72.288 10 64.003 10 64.003V31.9c0-8.284 5.861-14.103 5.861-14.103C21.702 12 29.986 12 29.986 12h36.067Zm-36.067 8c-4.945 0-8.429 3.416-8.488 3.475C18.001 26.945 18 31.9 18 31.9v32.104c0 4.972 3.51 8.484 3.51 8.484C25.018 76 29.986 76 29.986 76h36.067c4.937 0 8.42-3.473 8.453-3.506C78 68.985 78 64.004 78 64.004V62H60c-4.97 0-8.484-3.516-8.484-3.516C48 54.97 48 50 48 50v-4c0-4.97 3.516-8.484 3.516-8.484C55.03 34 60 34 60 34h18v-2.1c0-4.942-3.456-8.403-3.482-8.43-3.476-3.46-8.44-3.47-8.465-3.47H29.986ZM60 42c-1.657 0-2.828 1.172-2.828 1.172C56 44.343 56 46 56 46v4c0 1.657 1.172 2.828 1.172 2.828C58.343 54 60 54 60 54h18V42H60Z"/>',
  'WalletOutlinedIcon',
);
`},96295:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M40.77 75.06c3.35 0 6.07 2.67 6.07 5.97S44.12 87 40.77 87s-6.07-2.67-6.07-5.97 2.72-5.97 6.07-5.97ZM70.86 75.06c3.35 0 6.07 2.67 6.07 5.97S74.21 87 70.86 87s-6.07-2.67-6.07-5.97 2.72-5.97 6.07-5.97ZM18.15 9c6.33 0 9.99 3.08 10.99 9.23l5.31 32.84c1.08 6.71 5.08 10.06 11.99 10.06h24.98c4.89 0 7.74-2.37 8.54-7.11v-.01c.02-.12.04-.23.07-.34.03-.11.06-.22.1-.33.04-.11.08-.22.13-.32.05-.11.1-.21.16-.31s.12-.2.19-.3c.07-.1.14-.19.21-.28.08-.09.16-.18.24-.26.08-.08.17-.16.26-.24.09-.08.18-.15.28-.21.1-.07.2-.13.3-.19.1-.06.21-.11.32-.16s.22-.09.33-.13c.11-.04.22-.08.34-.11.11-.03.23-.06.35-.08.12-.02.23-.04.35-.05.12-.01.24-.02.36-.02.13 0 .26 0 .4.02.13.01.26.03.39.06l.39.09c.13.04.25.08.37.13s.24.11.36.17c.12.06.23.13.34.2a3.712 3.712 0 0 1 .61.49c.09.09.18.19.27.29.08.1.16.2.24.31s.14.22.2.34c.06.11.12.23.17.35.05.12.09.24.13.37.04.12.07.25.1.38s.05.26.06.39c.01.13.02.26.02.39 0 .22-.02.44-.06.66-.68 3.98-2.57 7.26-5.7 9.86-3.13 2.6-6.74 3.91-10.83 3.91H46.43c-4.97 0-9.35-1.59-13.13-4.76-3.78-3.18-6.06-7.18-6.85-12.01l-5.31-32.84c-.27-1.68-1.27-2.52-3-2.52h-6.1c-.13 0-.26 0-.4-.02a2.63 2.63 0 0 1-.39-.06l-.39-.09c-.13-.04-.25-.08-.37-.13s-.24-.11-.36-.17c-.12-.06-.23-.13-.34-.2a3.712 3.712 0 0 1-.61-.49c-.09-.09-.18-.19-.27-.29-.08-.1-.16-.2-.24-.31-.07-.11-.14-.22-.2-.34-.06-.11-.12-.23-.17-.35-.05-.12-.1-.24-.13-.37-.04-.12-.07-.25-.1-.38a2.63 2.63 0 0 1-.06-.39c-.01-.13-.02-.26-.02-.39s0-.26.02-.39c.01-.13.03-.26.06-.39s.06-.25.1-.38c.04-.12.08-.25.13-.37s.11-.24.17-.35c.06-.11.13-.23.2-.34.07-.11.15-.21.24-.31.08-.1.17-.2.27-.29a3.584 3.584 0 0 1 .61-.49c.11-.07.22-.14.34-.2.12-.06.24-.12.36-.17.12-.05.25-.09.37-.13.13-.04.26-.07.39-.09.13-.03.26-.04.39-.06.13-.01.26-.02.4-.02h6.1Z"/><path d="M69.28 13.04c3.95 0 7.32 1.42 10.11 4.27 2.76 2.82 4.15 6.22 4.15 10.18 0 1.92-.35 3.74-1.06 5.45-.03.08-.06.16-.1.24-2.44 5.73-8.61 12.21-18.52 19.43-.1.07-.16.11-.16.12-.1.08-.2.14-.32.21-.2.11-.4.23-.6.35-.59.36-1.22.55-1.9.55s-1.31-.18-1.9-.55c-.19-.12-.39-.24-.6-.35-.11-.06-.22-.13-.32-.21 0 0-.06-.04-.16-.12-9.9-7.22-16.08-13.7-18.52-19.43-.03-.07-.07-.15-.1-.24-.7-1.71-1.06-3.53-1.06-5.45 0-3.97 1.38-7.36 4.15-10.18 2.79-2.85 6.16-4.27 10.11-4.27 3.28 0 6.08.84 8.39 2.52 2.31-1.68 5.11-2.52 8.39-2.52Z"/>',
  'WantCartFilledIcon',
);
`},79244:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M87.94 55.33c.04-.23.06-.45.06-.67 0-.13 0-.26-.02-.39a2.63 2.63 0 0 0-.06-.39c-.03-.13-.06-.25-.1-.38-.04-.12-.08-.25-.13-.37s-.11-.24-.17-.35c-.06-.11-.13-.23-.2-.34a2.34 2.34 0 0 0-.24-.31c-.08-.1-.17-.2-.27-.29a3.584 3.584 0 0 0-.61-.49c-.11-.07-.22-.14-.34-.2-.12-.06-.24-.12-.36-.17-.12-.05-.25-.09-.37-.13-.13-.04-.26-.07-.39-.09-.13-.03-.26-.04-.39-.06-.13-.01-.26-.02-.4-.02-.12 0-.24 0-.36.02-.12.01-.24.03-.35.05-.12.02-.23.05-.35.08-.11.03-.23.07-.34.11-.11.04-.22.09-.33.13-.11.05-.21.1-.31.16s-.2.12-.3.19c-.1.07-.19.14-.28.21-.09.08-.18.15-.26.24-.08.08-.16.17-.24.26-.08.09-.15.18-.21.28-.07.1-.13.19-.19.3-.06.1-.11.21-.16.31-.05.11-.09.21-.13.32-.04.11-.07.22-.1.33s-.05.23-.07.34v.01c-.81 4.74-3.66 7.11-8.54 7.11H46.45c-6.91 0-10.9-3.35-11.99-10.06l-5.31-32.84C28.16 12.08 24.49 9 18.16 9h-6.1c-.13 0-.26 0-.4.02-.13.01-.26.03-.39.06l-.39.09c-.13.04-.25.08-.37.13s-.24.11-.36.17c-.12.06-.23.13-.34.2a3.712 3.712 0 0 0-.61.49c-.09.09-.18.19-.27.29-.08.1-.16.21-.24.31-.07.11-.14.22-.2.33-.06.12-.12.23-.17.35-.05.12-.1.24-.13.37-.04.12-.07.25-.1.38s-.05.26-.06.39c-.01.13-.02.26-.02.39s0 .26.02.39c.01.13.03.26.06.39s.06.25.1.38c.04.12.08.25.13.37s.11.24.17.35c.06.11.13.23.2.34.07.11.15.21.24.31.08.1.17.2.27.29a3.584 3.584 0 0 0 .61.49c.11.07.22.14.34.2.12.06.24.12.36.17.12.05.25.09.37.13.13.04.26.07.39.09.13.03.26.04.39.06s.26.02.4.02h6.1c1.73 0 2.73.84 3 2.52l5.31 32.84c.78 4.83 3.06 8.83 6.85 12.01 3.78 3.18 8.16 4.76 13.13 4.76h24.98c4.1 0 7.71-1.3 10.83-3.91 3.12-2.6 5.02-5.89 5.7-9.85Zm-24.34-.78c.17-.11.35-.21.53-.31.18-.1.34-.21.5-.33l.14-.1c10.12-7.38 16.46-14.06 19.01-20.04.04-.09.08-.19.12-.28.77-1.88 1.16-3.88 1.16-5.99 0-4.37-1.52-8.11-4.57-11.22-3.09-3.15-6.82-4.73-11.2-4.73-3.21 0-6.01.74-8.39 2.21-2.39-1.47-5.18-2.21-8.39-2.21-4.38 0-8.11 1.58-11.2 4.73-3.05 3.11-4.57 6.85-4.57 11.22a15.665 15.665 0 0 0 1.28 6.28c2.55 5.98 8.89 12.66 19.01 20.04l.14.1c.16.12.33.23.51.33s.36.2.53.31c.83.52 1.74.78 2.71.78s1.88-.26 2.71-.78Zm-2.71-7.82c8.39-6.23 13.54-11.59 15.44-16.06s.03-.08.04-.12c.39-.94.59-1.96.59-3.05 0-5.32-2.56-7.99-7.68-7.99-2.3 0-4.11.7-5.43 2.09-.07.07-.14.14-.21.2-.1.09-.2.17-.3.25-.11.08-.21.15-.33.22-.11.07-.23.13-.35.19-.12.06-.24.11-.36.15-.12.05-.25.08-.38.12-.13.03-.26.06-.39.08-.13.02-.26.04-.39.04h-.4c-.13 0-.26-.02-.4-.03-.13-.02-.26-.04-.39-.07-.13-.03-.26-.07-.38-.11-.13-.04-.25-.09-.37-.14-.12-.05-.24-.11-.35-.18-.11-.07-.23-.14-.33-.21-.11-.08-.21-.16-.31-.24-.1-.09-.19-.18-.28-.27-1.32-1.4-3.13-2.09-5.43-2.09-2.09 0-3.88.76-5.37 2.29-1.54 1.57-2.31 3.47-2.31 5.7 0 1.09.2 2.11.59 3.05.02.04.03.07.04.11 1.9 4.48 7.04 9.84 15.44 16.07ZM40.77 75.06c-3.35 0-6.07 2.67-6.07 5.97S37.42 87 40.77 87s6.07-2.67 6.07-5.97-2.72-5.97-6.07-5.97Zm30.09 0c-3.35 0-6.07 2.67-6.07 5.97S67.51 87 70.86 87s6.07-2.67 6.07-5.97-2.72-5.97-6.07-5.97Z" style="fill-rule:evenodd"/>',
  'WantCartOutlinedIcon',
);
`},41606:function(n,e){e.Z=`export { default as AIStarFilledIcon } from './AIStarFilledIcon';
export { default as AddCircleFilledIcon } from './AddCircleFilledIcon';
export { default as AddCircleOutlinedIcon } from './AddCircleOutlinedIcon';
export { default as AddPhotoOutlinedIcon } from './AddPhotoOutlinedIcon';
export { default as AddVideoOutlinedIcon } from './AddVideoOutlinedIcon';
export { default as AlarmClockOutlinedIcon } from './AlarmClockOutlinedIcon';
export { default as AlertCircleFilledIcon } from './AlertCircleFilledIcon';
export { default as AlertCircleOutlinedIcon } from './AlertCircleOutlinedIcon';
export { default as AllOutlinedIcon } from './AllOutlinedIcon';
export { default as AnnounceFilledIcon } from './AnnounceFilledIcon';
export { default as AnnounceOutlinedIcon } from './AnnounceOutlinedIcon';
export { default as ArrowDownCircleFilledIcon } from './ArrowDownCircleFilledIcon';
export { default as ArrowDownCircleOutlinedIcon } from './ArrowDownCircleOutlinedIcon';
export { default as ArrowDownFilledIcon } from './ArrowDownFilledIcon';
export { default as ArrowDownOutlinedIcon } from './ArrowDownOutlinedIcon';
export { default as ArrowLeftCircleFilledIcon } from './ArrowLeftCircleFilledIcon';
export { default as ArrowLeftCircleOutlinedIcon } from './ArrowLeftCircleOutlinedIcon';
export { default as ArrowLeftFilledIcon } from './ArrowLeftFilledIcon';
export { default as ArrowLeftOutlinedIcon } from './ArrowLeftOutlinedIcon';
export { default as ArrowRightCircleFilledIcon } from './ArrowRightCircleFilledIcon';
export { default as ArrowRightCircleOutlinedIcon } from './ArrowRightCircleOutlinedIcon';
export { default as ArrowRightFilledIcon } from './ArrowRightFilledIcon';
export { default as ArrowRightOutlinedIcon } from './ArrowRightOutlinedIcon';
export { default as ArrowTROutlinedIcon } from './ArrowTROutlinedIcon';
export { default as ArrowUpCircleFilledIcon } from './ArrowUpCircleFilledIcon';
export { default as ArrowUpCircleOutlinedIcon } from './ArrowUpCircleOutlinedIcon';
export { default as ArrowUpFilledIcon } from './ArrowUpFilledIcon';
export { default as ArrowUpOutlinedIcon } from './ArrowUpOutlinedIcon';
export { default as BankCardOutlinedIcon } from './BankCardOutlinedIcon';
export { default as CalendarOutlinedIcon } from './CalendarOutlinedIcon';
export { default as CameraOutlinedIcon } from './CameraOutlinedIcon';
export { default as ChangeOutlinedIcon } from './ChangeOutlinedIcon';
export { default as CloseCircleFilledIcon } from './CloseCircleFilled';
export { default as CloseCircleOutlinedIcon } from './CloseCircleOutlined';
export { default as CloseOutlinedIcon } from './CloseOutlinedIcon';
export { default as CommentFilledIcon } from './CommentFilledIcon';
export { default as CommentOutlinedIcon } from './CommentOutlinedIcon';
export { default as CopyOutlinedIcon } from './CopyOutlinedIcon';
export { default as CouponFilledIcon } from './CouponFilledIcon';
export { default as CouponOutlinedIcon } from './CouponOutlinedIcon';
export { default as DMVipOutlinedIcon } from './DMVipOutlinedIcon';
export { default as DeleteOutlinedIcon } from './DeleteOutlinedIcon';
export { default as DislikeOutlinedIcon } from './DislikeOutlinedIcon';
export { default as DownloadOutlinedIcon } from './DownloadOutlinedIcon';
export { default as EditOutlinedIcon } from './EditOutlinedIcon';
export { default as EmailOutlinedIcon } from './EmailOutlinedIcon';
export { default as EnlargeOutlinedIcon } from './EnlargeOutlinedIcon';
export { default as ExitFullScreenOutlinedIcon } from './ExitFullScreenOutlined';
export { default as ExtractOutlinedIcon } from './ExtractOutlinedIcon';
export { default as FlashLightFilledIcon } from './FlashLightFilledIcon';
export { default as FlashLightOutlinedIcon } from './FlashLightOutlinedIcon';
export { default as FollowOutlinedIcon } from './FollowOutlinedIcon';
export { default as FullScreenOutlinedIcon } from './FullScreenOutlinedIcon';
export { default as GiftCardOutlinedIcon } from './GiftCardOutlinedIcon';
export { default as HeartAddOutlinedIcon } from './HeartAddOutlinedIcon';
export { default as HeartFilledIcon } from './HeartFilledIcon';
export { default as HeartOutlinedIcon } from './HeartOutlinedIcon';
export { default as HelpCircleFilledIcon } from './HelpCircleFilledIcon';
export { default as HelpCircleOutlinedIcon } from './HelpCircleOutlinedIcon';
export { default as HomeFilledIcon } from './HomeFilledIcon';
export { default as HomeOutlinedIcon } from './HomeOutlinedIcon';
export { default as HotFilledIcon } from './HotFilledIcon';
export { default as LayerFilledIcon } from './LayerFilledIcon';
export { default as LayerOutlinedIcon } from './LayerOutlinedIcon';
export { default as LinkOutlinedIcon } from './LinkOutlined';
export { default as ListOutlinedIcon } from './ListOutlinedIcon';
export { default as LocationFilledIcon } from './LocationFilledIcon';
export { default as LocationOutlinedIcon } from './LocationOutlinedIcon';
export { default as LockFilledIcon } from './LockFilledIcon';
export { default as LockOutlinedIcon } from './LockOutlinedIcon';
export { default as MallOutlinedIcon } from './MallOutlinedIcon';
export { default as MessageOutlinedIcon } from './MessageOutlinedIcon';
export { default as MoneyCircleFilledIcon } from './MoneyCircleFilledIcon';
export { default as MoneyCircleOutlinedIcon } from './MoneyCircleOutlinedIcon';
export { default as MoreHorizontalOutlinedIcon } from './MoreHorizontalOutlinedIcon';
export { default as MoreVerticalOutlinedIcon } from './MoreVerticalOutlinedIcon';
export { default as MovieFilledIcon } from './MovieFilledIcon';
export { default as MovieOutlinedIcon } from './MovieOutlinedIcon';
export { default as NotCheckedCircleOutlinedIcon } from './NotCheckedCircleOutlinedIcon';
export { default as OrderOutlinedIcon } from './OrderOutlinedIcon';
export { default as PauseFilledIcon } from './PauseFilledIcon';
export { default as PauseOutlinedIcon } from './PauseOutlinedIcon';
export { default as PersonalOutlinedIcon } from './PersonalOutlinedIcon';
export { default as PictureOutlinedIcon } from './PictureOutlinedIcon';
export { default as PlayFilledIcon } from './PlayFilledIcon';
export { default as PlayOutlinedIcon } from './PlayOutlinedIcon';
export { default as PressOutlinedIcon } from './PressOutlinedIcon';
export { default as QRCodeOutlinedIcon } from './QRCodeOutlinedIcon';
export { default as QuestionnaireOutlinedIcon } from './QuestionnaireOutlinedIcon';
export { default as RedPocketOutlinedIcon } from './RedPocketOutlinedIcon';
export { default as RefreshOutlinedIcon } from './RefreshOutlinedIcon';
export { default as ReplayOutlinedIcon } from './ReplayOutlinedIcon';
export { default as ReportOutlinedIcon } from './ReportOutlinedIcon';
export { default as SafeFilledIcon } from './SafeFilledIcon';
export { default as SafeOutlinedIcon } from './SafeOutlinedIcon';
export { default as ScanOutlinedIcon } from './ScanOutlinedIcon';
export { default as SearchOutlinedIcon } from './SearchOutlinedIcon';
export { default as SeatFilledIcon } from './SeatFilledIcon';
export { default as SeatOutlinedIcon } from './SeatOutlinedIcon';
export { default as ServiceOutlinedIcon } from './ServiceOutlinedIcon';
export { default as SettingFilledIcon } from './SettingFilledIcon';
export { default as SettingOutlinedIcon } from './SettingOutlinedIcon';
export { default as ShareFilledIcon } from './ShareFilledIcon';
export { default as ShareOutlinedIcon } from './ShareOutlinedIcon';
export { default as ShowOutlinedIcon } from './ShowOutlinedIcon';
export { default as SortOutlinedIcon } from './SortOutlinedIcon';
export { default as SuccessCircleFilledIcon } from './SuccessCircleFilledIcon';
export { default as SuccessCircleOutlinedIcon } from './SuccessCircleOutlinedIcon';
export { default as SuccessOutlinedIcon } from './SuccessOutlinedIcon';
export { default as TagOutlinedIcon } from './TagOutlinedIcon';
export { default as ThumbDownFilledIcon } from './ThumbDownFilledIcon';
export { default as ThumbDownOutlinedIcon } from './ThumbDownOutlinedIcon';
export { default as ThumbUpFilledIcon } from './ThumbUpFilledIcon';
export { default as ThumbUpOutlinedIcon } from './ThumbUpOutlinedIcon';
export { default as TimeFilledIcon } from './TimeFilledIcon';
export { default as TimeOutlinedIcon } from './TimeOutlinedIcon';
export { default as TopOutlinedIcon } from './TopOutlinedIcon';
export { default as TopicFilledIcon } from './TopicFilledIcon';
export { default as TranspondOutlinedIcon } from './TranspondOutlinedIcon';
export { default as UploadOutlinedIcon } from './UploadOutlinedIcon';
export { default as VerificationOutlinedIcon } from './VerificationOutlinedIcon';
export { default as VideoOutlinedIcon } from './VideoOutlinedIcon';
export { default as ViewFilledIcon } from './ViewFilledIcon';
export { default as VolumeMuteFilledIcon } from './VolumeMuteFilledIcon';
export { default as VolumeMuteOutlinedIcon } from './VolumeMuteOutlinedIcon';
export { default as VolumeUpFilledIcon } from './VolumeUpFilledIcon';
export { default as VolumeUpOutlinedIcon } from './VolumeUpOutlinedIcon';
export { default as WalletOutlinedIcon } from './WalletOutlinedIcon';
export { default as WantCartFilledIcon } from './WantCartFilled';
export { default as WantCartOutlinedIcon } from './WantCartOutlined';
`},88019:function(n,e){e.Z=`.icon-container {
  display: flex;
  color: #2e333e;
  font-size: 15px;
  width: 100%;

  .bui-radio-group {
    width: 80px;
    flex: 0 0 auto;
    margin-right: 12px;
  }

  .icon-panel {
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
  }

  .bui-input-wrapper {
    width: 70%;
    background: var(--bui-color-bg-default);
    margin-bottom: 9px;
  }
}

.icon-container-hint {
  font-size: 13px;
  color: var(--bui-color-success);
  padding: 0 12px 9px;
}

.icon-container-content {
  overflow: auto;
}

.icon-container-modal {
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-content {
  display: flex;
  flex-direction: column;
  padding: 10px 20px;
  align-items: center;
  border-radius: 10px;
  background-color: var(--bui-color-bg-view);
}

.modal-content div:first-child {
  font-weight: bolder;
  font-size: 20px;
}

.modal-content div:nth-child(n + 2) {
  user-select: all;
}

.modal-content div:nth-child(n + 2)::selection {
  background-color: rgba(0, 0, 0, 0.2);
}

.icon-item {
  width: 128px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--bui-color-fg-default);
  background: var(--bui-color-bg-default);
  flex-direction: column;
  border-radius: 6px;
  margin: 5px;
  padding: 9px;
  cursor: pointer;
}

.icon-name {
  font-size: 10px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding: 5px 3px;
  text-align: center;
  width: 100%;
  color: var(--bui-color-fg-default);
}
`},8812:function(n,e){e.Z=`import React, { useEffect, useState } from 'react';
import { Input, Modal, Radio, RadioGroup } from '@bifrostui/react';
import * as iconComponents from '../components';
import './index.less';

const allIconsMap = {};
const allIcons = Object.keys(iconComponents)
  .sort()
  .map((importName) => {
    let theme;
    if (importName.indexOf('Outlined') !== -1) {
      theme = 'Outlined';
    } else {
      theme = 'Filled';
    }

    const name = importName.replace(/(Outlined|Filled|)$/, '');
    const icon = {
      importName,
      name,
      theme,
      Component: iconComponents[importName],
    };
    allIconsMap[importName] = icon;
    return icon;
  });

const IconDemo = () => {
  const [search, setSearch] = useState('');
  const [theme, setTheme] = useState('');
  const [icons, setIcons] = useState(allIcons);
  const [open, setOpen] = useState(false);
  const [currentIcon, setCurrentIcon] = useState(null);

  useEffect(() => {
    setIcons(
      allIcons.filter((item) => {
        const category = theme?.toLowerCase() || '';
        const componentName = item.importName?.toLowerCase() || '';

        if (category === 'all') {
          return item;
        }

        if (
          category === 'others' &&
          componentName.indexOf('filled') === -1 &&
          componentName.indexOf('outlined') === -1
        ) {
          return item;
        }

        if (componentName.indexOf(category) !== -1) {
          return item;
        }
        return false;
      }),
    );
  }, [theme]);

  useEffect(() => {
    setIcons(
      allIcons.filter((item) => {
        if (
          item.importName?.toLowerCase().indexOf(search.toLowerCase()) !== -1
        ) {
          return item;
        }
        return false;
      }),
    );
  }, [search]);

  return (
    <div className="icon-container">
      <RadioGroup
        value={theme}
        onChange={(_, data) => {
          setTheme(data.value);
        }}
      >
        <Radio value="All">All</Radio>
        <Radio value="Filled">Filled</Radio>
        <Radio value="Outlined">Outlined</Radio>
        <Radio value="Others">Others</Radio>
      </RadioGroup>
      <div className="icon-panel">
        <Input
          placeholder="Search icons"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
        />
        {search ? (
          <div className="icon-container-hint">
            {icons.length} matching results
          </div>
        ) : null}
        <div className="icon-container-content">
          {icons.map((icon) => {
            return (
              <div
                className="icon-item"
                key={icon.importName}
                title={icon.importName}
                onClick={() => {
                  setCurrentIcon(icon);
                  setOpen(true);
                }}
              >
                <icon.Component size="large" />
                <div className="icon-name">{icon.importName}</div>
              </div>
            );
          })}
        </div>
      </div>
      <Modal
        className="icon-container-modal"
        open={open}
        onClose={() => {
          setOpen(false);
          setCurrentIcon(null);
        }}
      >
        <div className="modal-content">
          <div> {currentIcon?.importName}</div>
          <div>
            import {\`{ \${currentIcon?.importName} }\`} from
            &apos;@bifrostui/icons-pioneer&apos;;
          </div>
          {currentIcon ? (
            <currentIcon.Component style={{ fontSize: '100px' }} />
          ) : null}
        </div>
      </Modal>
    </div>
  );
};

export default IconDemo;
`},79627:function(n,e){e.Z=`import { isMini } from '@bifrostui/utils';
import * as React from 'react';
import SvgIcon from '../components/SvgIcon';

export default function createSvgIcon(
  path: React.ReactNode | string,
  displayName: string,
): typeof SvgIcon {
  const Component = (props, ref) => (
    <SvgIcon ref={ref} component={isMini ? 'div' : 'svg'} {...props}>
      {path}
    </SvgIcon>
  );

  Component.displayName = \`\${displayName}Icon\`;

  // @ts-ignore internal component
  return React.memo(React.forwardRef(Component));
}
`},64384:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 88c22.1 0 40-17.9 40-40S70.1 8 48 8 8 25.9 8 48s17.9 40 40 40zM30.9 60.9 45 46.8V30c0-1.7 1.3-3 3-3s3 1.3 3 3v18c0 .8-.3 1.6-.9 2.1l-15 15c-1.2 1.2-3.1 1.2-4.2 0-1.2-1.2-1.2-3 0-4.2z"/>',
  'AccessTimeCircleFilledIcon',
);
`},72952:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 88c22.1 0 40-17.9 40-40S70.1 8 48 8 8 25.9 8 48s17.9 40 40 40zm0-65c2.8 0 5 2.2 5 5v20c0 1-.3 1.8-.7 2.6-.2.7-.6 1.3-1.2 1.9L35.5 68c-2 2-5.1 2-7.1 0s-2-5.1 0-7.1L43 46.4V28c0-2.8 2.2-5 5-5z"/>',
  'AccessTimeCircleFilledBoldIcon',
);
`},39959:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm0 6c-18.8 0-34 15.2-34 34s15.2 34 34 34 34-15.2 34-34-15.2-34-34-34zm16.1 46.9L50 46.8V30c0-1.7-1.3-3-3-3s-3 1.3-3 3v18c0 .8.3 1.6.9 2.1l15 15c1.2 1.2 3.1 1.2 4.2 0 1.2-1.2 1.2-3 0-4.2z"/>',
  'AccessTimeCircleOutlinedIcon',
);
`},16669:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 20c2.2 0 4 1.8 4 4v20h20c2.2 0 4 1.8 4 4s-1.8 4-4 4H52v20c0 2.2-1.8 4-4 4s-4-1.8-4-4V52H24c-2.2 0-4-1.8-4-4s1.8-4 4-4h20V24c0-2.2 1.8-4 4-4z"/>',
  'AddIcon',
);
`},52508:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm0 22c-1.7 0-3 1.3-3 3v12H33c-1.7 0-3 1.3-3 3s1.3 3 3 3h12v12c0 1.7 1.3 3 3 3s3-1.3 3-3V51h12c1.7 0 3-1.3 3-3s-1.3-3-3-3H51V33c0-1.7-1.3-3-3-3z"/>',
  'AddCircleFilledIcon',
);
`},53138:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 88c22.1 0 40-17.9 40-40S70.1 8 48 8 8 25.9 8 48s17.9 40 40 40zm3.3-43.3h13.3c1.8 0 3.3 1.5 3.3 3.3s-1.5 3.3-3.3 3.3H51.3v13.3c0 1.8-1.5 3.3-3.3 3.3s-3.3-1.5-3.3-3.3V51.3H31.3c-1.8 0-3.3-1.5-3.3-3.3s1.5-3.3 3.3-3.3h13.3V31.3c0-1.8 1.5-3.3 3.3-3.3s3.3 1.5 3.3 3.3v13.4z"/>',
  'AddCircleFilledBoldIcon',
);
`},20529:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 88C25.9 88 8 70.1 8 48S25.9 8 48 8s40 17.9 40 40-17.9 40-40 40zm0-6c18.8 0 34-15.2 34-34S66.8 14 48 14 14 29.2 14 48s15.2 34 34 34zm3-37h12c1.7 0 3 1.3 3 3s-1.3 3-3 3H51v12c0 1.7-1.3 3-3 3s-3-1.3-3-3V51H33c-1.7 0-3-1.3-3-3s1.3-3 3-3h12V33c0-1.7 1.3-3 3-3s3 1.3 3 3v12z"/>',
  'AddCircleOutlinedIcon',
);
`},44914:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path class="st0" d="M48 1.2c25.8 0 46.8 21 46.8 46.8S73.8 94.8 48 94.8 1.2 73.8 1.2 48 22.2 1.2 48 1.2Zm0 8.3C26.7 9.5 9.5 26.7 9.5 48S26.7 86.5 48 86.5 86.5 69.3 86.5 48 69.3 9.5 48 9.5Zm0 17.8c2.3 0 4.1 1.9 4.1 4.1v12.4h12.4c2.3 0 4.1 1.9 4.1 4.1S66.7 52 64.5 52H52.1v12.4c0 2.3-1.9 4.1-4.1 4.1s-4.1-1.9-4.1-4.1V52H31.5c-2.3 0-4.1-1.9-4.1-4.1s1.9-4.1 4.1-4.1h12.4V31.4c0-2.3 1.9-4.1 4.1-4.1Z"/>',
  'AddCircleOutlinedBoldIcon',
);
`},22966:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M77 13c6.1 0 11 4.9 11 11v14c0 1.7-1.3 3-3 3-3.9 0-7 3.1-7 7s3.1 7 7 7c1.7 0 3 1.3 3 3v14c0 6.1-4.9 11-11 11H19c-6.1 0-11-4.9-11-11V58c0-1.7 1.3-3 3-3 3.9 0 7-3.1 7-7s-3.1-7-7-7c-1.7 0-3-1.3-3-3V24c0-6.1 4.9-11 11-11h58zm0 6H19c-2.8 0-5 2.2-5 5v11.3c5.7 1.4 10 6.5 10 12.7s-4.3 11.3-10 12.7V72c0 2.8 2.2 5 5 5h58c2.8 0 5-2.2 5-5V60.7c-5.7-1.4-10-6.5-10-12.7s4.3-11.3 10-12.7V24c0-2.8-2.2-5-5-5zM48 35.5c1.7 0 3 1.3 3 3v7h7c1.6 0 2.9 1.2 3 2.8v.2c0 1.7-1.3 3-3 3h-7v7c0 1.6-1.2 2.9-2.8 3H48c-1.7 0-3-1.3-3-3v-7h-7c-1.6 0-2.9-1.2-3-2.8v-.2c0-1.7 1.3-3 3-3h7v-7c0-1.6 1.2-2.9 2.8-3h.2z"/>',
  'AddCouponOutlinedIcon',
);
`},82283:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 10c2.2 0 4 1.8 4 4v30h30c2.2 0 4 1.8 4 4s-1.8 4-4 4H52v30c0 2.2-1.8 4-4 4s-4-1.8-4-4V52H14c-2.2 0-4-1.8-4-4s1.8-4 4-4h30V14c0-2.2 1.8-4 4-4z"/>',
  'AddLargeIcon',
);
`},52297:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M18 59.2V37.9C18 21.4 31.4 8 48 8s30 13.4 30 29.9v21.3l5.7 11.3c1 2-.5 4.3-2.7 4.3H15c-2.2 0-3.7-2.3-2.7-4.3L18 59.2zm58.1 9.7-3.8-7.6c-.2-.4-.3-.9-.3-1.3V38c0-13.2-10.7-24-24-24S24 24.7 24 38v22c0 .5-.1.9-.3 1.3l-3.8 7.6h56.2zM34.6 83.2c-1.3-1.1-1.4-2.9-.4-4.2 1.1-1.3 3-1.4 4.2-.4 2.7 2.2 6 3.5 9.6 3.5 3.6 0 6.9-1.2 9.6-3.5 1.3-1.1 3.2-.9 4.2.4 1.1 1.3.9 3.2-.4 4.2C57.7 86.3 53 88 48 88s-9.7-1.7-13.4-4.8z"/>',
  'AlarmOutlinedIcon',
);
`},87908:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm0 51c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4zm0-34c-2.2 0-4 1.8-4 4v22c0 2.2 1.8 4 4 4s4-1.8 4-4V29c0-2.2-1.8-4-4-4z"/>',
  'AlertCircleFilledIcon',
);
`},21333:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path class="st0" d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm0 50c-2.7 0-4.9 2.1-5 4.8V65c0 2.8 2.2 5 5 5 2.7 0 4.9-2.1 5-4.8V63c0-2.8-2.2-5-5-5zm0-33c-2.7 0-4.9 2.1-5 4.8V50c0 2.8 2.2 5 5 5 2.7 0 4.9-2.1 5-4.8V30c0-2.8-2.2-5-5-5z"/>',
  'AlertCircleFilledBoldIcon',
);
`},11483:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm0 6c-18.8 0-34 15.2-34 34s15.2 34 34 34 34-15.2 34-34-15.2-34-34-34zm0 47c2.2 0 4 1.8 4 4s-1.8 4-4 4-4-1.8-4-4 1.8-4 4-4zm0-34c2.2 0 4 1.8 4 4v22c0 2.2-1.8 4-4 4s-4-1.8-4-4V31c0-2.2 1.8-4 4-4z"/>',
  'AlertCircleOutlinedIcon',
);
`},34013:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M31.9 19c11.7 0 23.6 8.1 36 23.9 4-5.2 8.3-7.9 12.9-7.9C87.6 35 93 40.9 93 48s-5.4 13-12.2 13c-4.6 0-8.9-2.7-12.9-7.9C55.5 68.9 43.6 77 31.9 77 15.9 77 3 64 3 48s12.9-29 28.9-29zm0 6C19.3 25 9 35.3 9 48s10.3 23 22.9 23c9.7 0 20.6-7.6 32.3-23-11.7-15.4-22.5-23-32.3-23zm4.2 24.7c1.3-1.1 3.2-.9 4.2.4 1.1 1.3.9 3.2-.4 4.2L36.7 57l3.2 2.7c1.3 1.1 1.4 3 .4 4.2-1.1 1.3-3 1.4-4.2.4l-6-5c-1.4-1.2-1.4-3.4 0-4.6l6-5zm-13-9c1.3-1.1 3.2-.9 4.2.4 1.1 1.3.9 3.2-.4 4.2L23.7 48l3.2 2.7c1.3 1.1 1.4 3 .4 4.2-1.1 1.3-3 1.4-4.2.4l-6-5c-1.4-1.2-1.4-3.4 0-4.6l6-5zm57.7.3c-2.8 0-5.9 2.2-9.1 6.9l.1.1-.1.1c3.3 4.7 6.4 6.9 9.1 6.9 3.4 0 6.2-3.1 6.2-7s-2.8-7-6.2-7zm-44.7-9.3c1.3-1.1 3.2-.9 4.2.4 1.1 1.3.9 3.2-.4 4.2L36.7 39l3.2 2.7c1.3 1.1 1.4 3 .4 4.2-1.1 1.3-3 1.4-4.2.4l-6-5c-1.4-1.2-1.4-3.4 0-4.6l6-5z"/>',
  'AliFishOutlinedIcon',
);
`},59756:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 81c-18.2 0-33-14.8-33-33s14.8-33 33-33 33 14.8 33 33-14.8 33-33 33zm0-6c14.9 0 27-12.1 27-27S62.9 21 48 21 21 33.1 21 48s12.1 27 27 27zM34.6 64.2c-1.3-1.1-1.4-3-.4-4.2 1.1-1.3 3-1.4 4.2-.4 2.7 2.2 6 3.5 9.6 3.5 3.6 0 6.9-1.2 9.6-3.5 1.3-1.1 3.2-.9 4.2.4 1.1 1.3.9 3.2-.4 4.2C57.7 67.3 53 69 48 69s-9.7-1.7-13.4-4.8zM7.1 36c.6-1.6 2.3-2.4 3.8-1.8s2.4 2.3 1.8 3.8c-1.1 3.2-1.7 6.6-1.7 10 0 3.4.6 6.8 1.7 10 .6 1.6-.3 3.3-1.8 3.8s-3.3-.2-3.8-1.8C5.7 56.1 5 52.1 5 48s.7-8.1 2.1-12zm81.8 0c1.4 3.9 2.1 7.9 2.1 12s-.7 8.1-2.1 12c-.6 1.6-2.3 2.4-3.8 1.8s-2.4-2.3-1.8-3.8c1.2-3.2 1.7-6.6 1.7-10 0-3.4-.6-6.8-1.7-10-.6-1.6.3-3.3 1.8-3.8s3.3.2 3.8 1.8zM59 34c1.7 0 3 1.3 3 3v4c0 1.7-1.3 3-3 3s-3-1.3-3-3v-4c0-1.7 1.4-3 3-3zm-22 0c1.7 0 3 1.3 3 3v4c0 1.7-1.3 3-3 3s-3-1.3-3-3v-4c0-1.7 1.3-3 3-3z"/>',
  'AliSweetOutlinedIcon',
);
`},42187:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 7.8c6.5 0 12.8 1.6 18.4 4.5C71.5 10.1 77 9 83 9c2.2 0 3.7 2.3 2.7 4.3-2 4-3.8 7.6-5.3 10.9 4.9 6.8 7.6 15 7.6 23.6 0 22.1-17.9 40-40 40S8 69.9 8 47.8s17.9-40 40-40zM31 34c-2.2 0-4 1.8-4 4v6c0 2.2 1.8 4 4 4s4-1.8 4-4v-6c0-2.2-1.8-4-4-4zm16 0c-2.2 0-4 1.8-4 4v6c0 2.2 1.8 4 4 4s4-1.8 4-4v-6c0-2.2-1.8-4-4-4z"/>',
  'AliWangWangFilledIcon',
);
`},54075:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M83 9c2.2 0 3.7 2.3 2.7 4.3-2 4-3.8 7.6-5.3 10.9 4.9 6.8 7.6 15 7.6 23.6 0 22.1-17.9 40-40 40S8 69.9 8 47.8s17.9-40 40-40c6.5 0 12.8 1.6 18.4 4.5C71.5 10.1 77 9 83 9zm-15.4 9.3c-.9.4-1.9.4-2.8-.1-5.1-2.9-10.8-4.4-16.8-4.4-18.8 0-34 15.2-34 34s15.2 34 34 34 34-15.2 34-34c0-7.9-2.7-15.3-7.5-21.3-.7-.9-.9-2.1-.4-3.2 1.2-2.4 2.4-5.1 3.9-8-3.7.5-7.2 1.5-10.4 3zM31 34c2.2 0 4 1.8 4 4v6c0 2.2-1.8 4-4 4s-4-1.8-4-4v-6c0-2.2 1.8-4 4-4zm16 0c2.2 0 4 1.8 4 4v6c0 2.2-1.8 4-4 4s-4-1.8-4-4v-6c0-2.2 1.8-4 4-4z"/>',
  'AliWangWangOutlinedIcon',
);
`},28617:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M79 37c3.9 0 7 3.1 7 7v8c0 3.9-3.1 7-7 7H17c-3.9 0-7-3.1-7-7v-8c0-3.9 3.1-7 7-7h62zm0 6H17c-.6 0-1 .4-1 1v8c0 .6.4 1 1 1h62c.6 0 1-.4 1-1v-8c0-.6-.4-1-1-1zM48 14c1.7 0 3 1.3 3 3v13c0 1.7-1.3 3-3 3s-3-1.3-3-3V17c0-1.7 1.3-3 3-3zm0 49c1.7 0 3 1.3 3 3v13c0 1.7-1.3 3-3 3s-3-1.3-3-3V66c0-1.7 1.3-3 3-3z"/>',
  'AlignCenterFilledIcon',
);
`},99063:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M79 51c3.9 0 7 3.1 7 7v8c0 3.9-3.1 7-7 7H31c-3.9 0-7-3.1-7-7v-8c0-3.9 3.1-7 7-7h48zm0 6H31c-.6 0-1 .4-1 1v8c0 .6.4 1 1 1h48c.6 0 1-.4 1-1v-8c0-.6-.4-1-1-1zM62 23c3.9 0 7 3.1 7 7v8c0 3.9-3.1 7-7 7H31c-3.9 0-7-3.1-7-7v-8c0-3.9 3.1-7 7-7h31zm0 6H31c-.6 0-1 .4-1 1v8c0 .6.4 1 1 1h31c.6 0 1-.4 1-1v-8c0-.6-.4-1-1-1zM13 14c1.7 0 3 1.3 3 3v62c0 1.7-1.3 3-3 3s-3-1.3-3-3V17c0-1.7 1.3-3 3-3z"/>',
  'AlignLeftFilledIcon',
);
`},70502:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M65 51c3.9 0 7 3.1 7 7v8c0 3.9-3.1 7-7 7H17c-3.9 0-7-3.1-7-7v-8c0-3.9 3.1-7 7-7h48zm0 6H17c-.6 0-1 .4-1 1v8c0 .6.4 1 1 1h48c.6 0 1-.4 1-1v-8c0-.6-.4-1-1-1zm0-34c3.9 0 7 3.1 7 7v8c0 3.9-3.1 7-7 7H34c-3.9 0-7-3.1-7-7v-8c0-3.9 3.1-7 7-7h31zm0 6H34c-.6 0-1 .4-1 1v8c0 .6.4 1 1 1h31c.6 0 1-.4 1-1v-8c0-.6-.4-1-1-1zm18-15c1.7 0 3 1.3 3 3v62c0 1.7-1.3 3-3 3s-3-1.3-3-3V17c0-1.7 1.3-3 3-3z"/>',
  'AlignRightFilledIcon',
);
`},7561:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m40.9 48 22.8-21.1c1.6-1.5 1.7-4 .2-5.7-1.5-1.6-4-1.7-5.7-.2l-26 24a4.05 4.05 0 0 0 0 5.9l26 24c1.6 1.5 4.2 1.4 5.7-.2 1.5-1.6 1.4-4.2-.2-5.7L40.9 48z"/>',
  'ArrowBackwardIcon',
);
`},95155:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M16.4 48 50 17.2c1.2-1.1 1.3-3 .2-4.2-1.1-1.2-3-1.3-4.2-.2l-36 33a2.97 2.97 0 0 0 0 4.4l36 33c1.2 1.1 3.1 1 4.2-.2s1-3.1-.2-4.2L16.4 48z"/>',
  'ArrowBackwardLargeIcon',
);
`},43176:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m48 55.1 21.1-22.8c1.5-1.6 4-1.7 5.7-.2 1.6 1.5 1.7 4 .2 5.7l-24 26a4.05 4.05 0 0 1-5.9 0l-24-26c-1.5-1.6-1.4-4.2.2-5.7 1.6-1.5 4.2-1.4 5.7.2l21 22.8z"/>',
  'ArrowDownwardIcon',
);
`},25343:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 61.6 78.8 28c1.1-1.2 3-1.3 4.2-.2 1.2 1.1 1.3 3 .2 4.2l-33 36a2.97 2.97 0 0 1-4.4 0l-33-36c-1.1-1.2-1-3.1.2-4.2s3.1-1 4.2.2L48 61.6z"/>',
  'ArrowDownwardLargeIcon',
);
`},11818:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M55.1 48 32.3 26.9c-1.6-1.5-1.7-4-.2-5.7 1.5-1.6 4-1.7 5.7-.2l26 24c1.7 1.6 1.7 4.3 0 5.9l-26 24c-1.6 1.5-4.2 1.4-5.7-.2-1.5-1.6-1.4-4.2.2-5.7l22.8-21z"/>',
  'ArrowForwardIcon',
);
`},51365:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M76.6 48 43 17.2c-1.2-1.1-1.3-3-.2-4.2s3-1.3 4.2-.2l36 33c1.3 1.2 1.3 3.2 0 4.4l-36 33c-1.2 1.1-3.1 1-4.2-.2s-1-3.1.2-4.2L76.6 48z"/>',
  'ArrowForwardLargeIcon',
);
`},20203:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm0 6c-18.8 0-34 15.2-34 34s15.2 34 34 34 34-15.2 34-34-15.2-34-34-34zm2.3 15.1 11.1 11.1c1.1 1.1 1.1 3-.1 4.2-1.2 1.2-3.1 1.2-4.2.1l-6.2-6.2v26.8c0 1.6-1.3 2.9-2.9 2.9s-2.9-1.3-2.9-2.9V38.6l-6.3 6.3c-1.1 1.1-2.9 1.2-4.1.2l-.1-.1c-1.1-1.1-1.1-3 .1-4.2l11.5-11.5c1.1-1.3 3-1.4 4.1-.2z"/>',
  'ArrowUpCircleOutlinedIcon',
);
`},13716:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m48 40.9 21.1 22.8c1.5 1.6 4 1.7 5.7.2 1.6-1.5 1.7-4 .2-5.7l-24-26a4.05 4.05 0 0 0-5.9 0l-24 26c-1.5 1.6-1.4 4.2.2 5.7 1.6 1.5 4.2 1.4 5.7-.2l21-22.8z"/>',
  'ArrowUpwardIcon',
);
`},53679:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 34.4 17.2 68c-1.1 1.2-3 1.3-4.2.2-1.2-1.1-1.3-3-.2-4.2l33-36c1.2-1.3 3.2-1.3 4.4 0l33 36c1.1 1.2 1 3.1-.2 4.2s-3.1 1-4.2-.2L48 34.4z"/>',
  'ArrowUpwardLargeIcon',
);
`},59118:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M51 62c0 1.7-1.3 3-3 3s-3-1.3-3-3V34c0-1.7 1.3-3 3-3s3 1.3 3 3v28zm15 0c0 1.7-1.3 3-3 3s-3-1.3-3-3V46c0-1.7 1.3-3 3-3s3 1.3 3 3v16zm-30 0c0 1.7-1.3 3-3 3s-3-1.3-3-3V42c0-1.7 1.3-3 3-3s3 1.3 3 3v20zM19 13h58c6.1 0 11 4.9 11 11v48c0 6.1-4.9 11-11 11H19c-6.1 0-11-4.9-11-11V24c0-6.1 4.9-11 11-11zm0 6c-2.8 0-5 2.2-5 5v48c0 2.8 2.2 5 5 5h58c2.8 0 5-2.2 5-5V24c0-2.8-2.2-5-5-5H19z"/>',
  'AssessmentOutlinedIcon',
);
`},97872:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M58 8c3.5 0 6.4 2.6 6.9 6H72c6.1 0 11 4.9 11 11v52c0 6.1-4.9 11-11 11H24c-6.1 0-11-4.9-11-11V25c0-6.1 4.9-11 11-11h7.1c.5-3.4 3.4-6 6.9-6h20zm14 12h-7.1c-.5 3.4-3.4 6-6.9 6H38c-3.5 0-6.4-2.6-6.9-6H24c-2.8 0-5 2.2-5 5v52c0 2.8 2.2 5 5 5h48c2.8 0 5-2.2 5-5V25c0-2.8-2.2-5-5-5zM44 65c1.7 0 3 1.3 3 3s-1.3 3-3 3H32c-1.7 0-3-1.3-3-3s1.3-3 3-3h12zm10-14c1.7 0 3 1.3 3 3s-1.3 3-3 3H32c-1.7 0-3-1.3-3-3s1.3-3 3-3h22zm10-14c1.7 0 3 1.3 3 3s-1.3 3-3 3H32c-1.7 0-3-1.3-3-3s1.3-3 3-3h32zm-6-23H38c-.6 0-1 .4-1 1v4c0 .6.4 1 1 1h20c.6 0 1-.4 1-1v-4c0-.6-.4-1-1-1z"/>',
  'AssignmentOutlinedIcon',
);
`},52362:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 12c15.3 0 28.6 9.6 33.8 23.6C87.2 37.2 91 42.2 91 48s-3.8 10.8-9.2 12.4C76.6 74.4 63.3 84 48 84s-28.6-9.6-33.8-23.6C8.8 58.8 5 53.8 5 48s3.8-10.8 9.2-12.4C19.4 21.6 32.7 12 48 12zm0 6c-13.2 0-24.7 8.6-28.6 21-.3 1.1-1.3 1.9-2.4 2.1-3.4.5-6 3.4-6 6.9s2.6 6.4 6 6.9c1.1.2 2.1 1 2.4 2.1C23.3 69.4 34.8 78 48 78s24.7-8.6 28.6-21c.3-1.1 1.3-1.9 2.4-2.1 3.4-.5 6-3.4 6-6.9s-2.6-6.4-6-6.9c-1.1-.2-2.1-1-2.4-2.1-2.1-6.7-6.4-12.3-12.1-16-1.6 6.5-7.3 9.3-16 8-1.6-.3-2.8-1.8-2.5-3.4.3-1.6 1.8-2.8 3.4-2.5 6.5 1 9.2-.5 9.5-5C55.5 18.7 51.8 18 48 18zM34.2 59.9c1.1-1.3 3-1.4 4.2-.4 2.7 2.2 6 3.5 9.6 3.5 3.6 0 6.9-1.2 9.6-3.5 1.3-1.1 3.2-.9 4.2.4 1.1 1.3.9 3.2-.4 4.2C57.7 67.3 53 69 48 69s-9.7-1.7-13.4-4.8c-1.3-1.1-1.5-3-.4-4.3zM36 38c2.2 0 4 1.8 4 4v4c0 2.2-1.8 4-4 4s-4-1.8-4-4v-4c0-2.2 1.8-4 4-4zm24 0c2.2 0 4 1.8 4 4v4c0 2.2-1.8 4-4 4s-4-1.8-4-4v-4c0-2.2 1.8-4 4-4z"/>',
  'BabyOutlinedIcon',
);
`},76086:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M88 31H8v-7c0-6.1 4.9-11 11-11h58c6.1 0 11 4.9 11 11v7zm0 6v35c0 6.1-4.9 11-11 11H19c-6.1 0-11-4.9-11-11V37h80zM71 63H61c-1.7 0-3 1.3-3 3s1.3 3 3 3h10c1.7 0 3-1.3 3-3s-1.3-3-3-3z"/>',
  'BankCardFilledIcon',
);
`},25500:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M82 37H14v35c0 2.8 2.2 5 5 5h58c2.8 0 5-2.2 5-5V37zm-68-6h68v-7c0-2.8-2.2-5-5-5H19c-2.8 0-5 2.2-5 5v7zm57 32c1.7 0 3 1.3 3 3s-1.3 3-3 3H61c-1.7 0-3-1.3-3-3s1.3-3 3-3h10zM19 13h58c6.1 0 11 4.9 11 11v48c0 6.1-4.9 11-11 11H19c-6.1 0-11-4.9-11-11V24c0-6.1 4.9-11 11-11z"/>',
  'BankCardOutlinedIcon',
);
`},76669:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 88c22.1 0 40-17.9 40-40S70.1 8 48 8 8 25.9 8 48s17.9 40 40 40zM33 45h30c1.7 0 3 1.3 3 3s-1.3 3-3 3H33c-1.7 0-3-1.3-3-3s1.3-3 3-3z"/>',
  'BlockCircleFilledIcon',
);
`},82088:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 88C25.9 88 8 70.1 8 48S25.9 8 48 8s40 17.9 40 40-17.9 40-40 40zm0-6c18.8 0 34-15.2 34-34S66.8 14 48 14 14 29.2 14 48s15.2 34 34 34zM33 45h30c1.7 0 3 1.3 3 3s-1.3 3-3 3H33c-1.7 0-3-1.3-3-3s1.3-3 3-3z"/>',
  'BlockCircleOutlinedIcon',
);
`},45292:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path class="st0" d="M94.8 48c0-25.8-21-46.8-46.8-46.8S1.2 22.2 1.2 48s21 46.8 46.8 46.8 46.8-21 46.8-46.8ZM9.5 48C9.5 26.7 26.7 9.5 48 9.5S86.5 26.7 86.5 48 69.3 86.5 48 86.5 9.5 69.3 9.5 48Zm21.9 4.1c-2.3 0-4.1-1.9-4.1-4.1s1.9-4.1 4.1-4.1h33.1c2.3 0 4.1 1.9 4.1 4.1s-1.9 4.1-4.1 4.1H31.4Z"/>',
  'BlockCircleOutlinedBoldIcon',
);
`},59017:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm0 3.3c-20.3 0-36.7 16.4-36.7 36.7S27.7 84.7 48 84.7 84.7 68.3 84.7 48 68.3 11.3 48 11.3zm16.7 33.4c1.8 0 3.3 1.5 3.3 3.3s-1.5 3.3-3.3 3.3H31.3c-1.8 0-3.3-1.5-3.3-3.3s1.5-3.3 3.3-3.3h33.4z"/>',
  'BlockCircleOutlinedThinIcon',
);
`},50089:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M20.7 18.2c2.1-5.9 9.3-8.3 15.8-6L74.1 26H77c6.1 0 11 4.9 11 11v11c0 1.7-1.3 3-3 3-3.3 0-6 2.7-6 6s2.7 6 6 6c1.7 0 3 1.3 3 3v11c0 6.1-4.9 11-11 11H19c-6.1 0-11-4.9-11-11V66c0-1.7 1.3-3 3-3 3.3 0 6-2.7 6-6s-2.7-6-6-6c-1.7 0-3-1.3-3-3V37c0-5.7 4.3-10.4 9.8-10.9l2.9-7.9zM77 32H19c-2.8 0-5 2.2-5 5v8.4c5.2 1.3 9 6 9 11.6s-3.8 10.3-9 11.6V77c0 2.8 2.2 5 5 5h58c2.8 0 5-2.2 5-5v-8.4c-5.2-1.3-9-6-9-11.6s3.8-10.3 9-11.6V37c0-2.8-2.2-5-5-5zM60 60.6c1.7 0 3 1.3 3 3s-1.3 3-3 3H36c-1.7 0-3-1.3-3-3s1.3-3 3-3h24zm0-14c1.7 0 3 1.3 3 3s-1.3 3-3 3H36c-1.7 0-3-1.3-3-3s1.3-3 3-3h24zM34.4 17.9c-3.7-1.3-7.2-.1-8.1 2.4L24.2 26h32.4l-22.2-8.1z"/>',
  'BogoOutlinedIcon',
);
`},45291:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M37.1 55H21c-2.1 0-3.6-2.1-2.8-4.1l16-42C34.6 7.8 35.8 7 37 7h27c2.1 0 3.6 2.2 2.8 4.1L57.5 34H75c2.6 0 4 3 2.3 5l-43 49c-2.1 2.4-6 .3-5.2-2.7l8-30.3z"/>',
  'BoltFilledIcon',
);
`},42934:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M37.1 55H21c-2.1 0-3.6-2.1-2.8-4.1l16-42C34.6 7.8 35.8 7 37 7h27c2.1 0 3.6 2.2 2.8 4.1L57.5 34H75c2.6 0 4 3 2.3 5l-43 49c-2.1 2.4-6 .3-5.2-2.7l8-30.3zm2-42L25.4 49H41c2 0 3.4 1.9 2.9 3.8l-5.7 21.7L68.4 40H53c-2.1 0-3.6-2.2-2.8-4.1L59.5 13H39.1z"/>',
  'BoltOutlinedIcon',
);
`},99234:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M14 82V19c0-6.1 4.9-11 11-11h26c6.1 0 11 4.9 11 11v6.2l14.1 7.3c3.6 1.9 5.9 5.7 5.9 9.8V82h3c1.7 0 3 1.3 3 3s-1.3 3-3 3H11c-1.7 0-3-1.3-3-3s1.3-3 3-3h3zm48 0h14V42.2c0-1.9-1-3.6-2.7-4.4L62 31.9V82zm-42 0h36V19c0-2.8-2.2-5-5-5H25c-2.8 0-5 2.2-5 5v63z"/>',
  'BuildingOutlinedIcon',
);
`},35040:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M65 10a3 3 0 0 1 3 3v3h7.004c6.076 0 10.995 4.924 10.995 11.009L86 53.316c-.367 1.041-1.325 1.569-2.873 1.584-1.552.015-2.575-.497-3.07-1.535l-.058.001V27.009A4.997 4.997 0 0 0 75.004 22H68v3a3 3 0 1 1-6 0v-3H34v3a3 3 0 1 1-6 0v-3h-7.004A5.002 5.002 0 0 0 16 27.009V74.99A4.997 4.997 0 0 0 20.996 80l32.281-.001v.03c1.096.34 1.671 1.232 1.726 2.675l.004.232c0 1.58-.576 2.592-1.73 3.036V86H20.996C14.92 86 10 81.076 10 74.991V27.01C10 20.929 14.922 16 20.996 16H28v-3a3 3 0 1 1 6 0v3h28v-3a3 3 0 0 1 3-3Zm20.08 48.42a3.142 3.142 0 0 1 0 4.443l-8.887 8.887 8.886 8.887a3.142 3.142 0 0 1-4.443 4.443l-8.886-8.887-8.887 8.887a3.142 3.142 0 1 1-4.443-4.443l8.886-8.887-8.886-8.887a3.142 3.142 0 0 1 4.443-4.443l8.887 8.887 8.886-8.887a3.142 3.142 0 0 1 4.443 0ZM55 48.5a3 3 0 0 1 0 6H29a3 3 0 0 1 0-6h26Zm12-15a3 3 0 0 1 0 6H29a3 3 0 0 1 0-6h38Z" fill="#000"/>',
  'CalendarCancelOutlinedIcon',
);
`},51822:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M65 10c1.7 0 3 1.3 3 3v3h7c6.1 0 11 4.9 11 11v48c0 6.1-4.9 11-11 11H21c-6.1 0-11-4.9-11-11V27c0-6.1 4.9-11 11-11h7v-3c0-1.7 1.3-3 3-3s3 1.3 3 3v3h28v-3c0-1.7 1.3-3 3-3zM28 22h-7c-2.8 0-5 2.2-5 5v48c0 2.8 2.2 5 5 5h54c2.8 0 5-2.2 5-5V27c0-2.8-2.2-5-5-5h-7v3c0 1.7-1.3 3-3 3s-3-1.3-3-3v-3H34v3c0 1.7-1.3 3-3 3s-3-1.3-3-3v-3zm39.1 11.9c1.1 1.1 1.2 2.9.1 4.1l-.1.1-3.2 3.2c4 3 7.1 7 9 11.7-4 10-13.7 17-25.1 17-3.7 0-7.2-.7-10.5-2.1l-4.2 4.2c-1.2 1.2-3.1 1.2-4.2 0-1.1-1.1-1.2-2.9-.1-4.1l.1-.1 3-3c-4.1-3-7.3-7.1-9.2-11.8 4-10 13.7-17 25.1-17 3.8 0 7.4.8 10.7 2.2l4.3-4.3c1.3-1.3 3.1-1.3 4.3-.1zm-7.5 11.7L42 63.2c1.7.5 3.5.8 5.4.8h.4c7.7 0 14.7-4.2 18.3-10.8l.1-.2-.1-.2c-1.6-2.9-3.8-5.4-6.5-7.2zM47.8 42c-7.7 0-14.7 4.2-18.3 10.8l-.2.2.1.2c1.7 3 4 5.5 6.8 7.3l17.6-17.6c-1.8-.5-3.7-.9-5.7-.9h-.3z"/>',
  'CalendarInvisibleOutlinedIcon',
);
`},18135:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M68 16h7c6.1 0 11 4.9 11 11v48c0 6.1-4.9 11-11 11H21c-6.1 0-11-4.9-11-11V27c0-6.1 4.9-11 11-11h7v-3c0-1.7 1.3-3 3-3s3 1.3 3 3v3h28v-3c0-1.7 1.3-3 3-3s3 1.3 3 3v3zm0 6v3c0 1.7-1.3 3-3 3s-3-1.3-3-3v-3H34v3c0 1.7-1.3 3-3 3s-3-1.3-3-3v-3h-7c-2.8 0-5 2.2-5 5v48c0 2.8 2.2 5 5 5h54c2.8 0 5-2.2 5-5V27c0-2.8-2.2-5-5-5h-7zm-1 21c1.7 0 3 1.3 3 3s-1.3 3-3 3H29c-1.7 0-3-1.3-3-3s1.3-3 3-3h38zM55 58c1.7 0 3 1.3 3 3s-1.3 3-3 3H29c-1.7 0-3-1.3-3-3s1.3-3 3-3h26z"/>',
  'CalendarOutlinedIcon',
);
`},68623:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M65 10c1.7 0 3 1.3 3 3v3h7c6.1 0 11 4.9 11 11v48c0 6.1-4.9 11-11 11H21c-6.1 0-11-4.9-11-11V27c0-6.1 4.9-11 11-11h7v-3c0-1.7 1.3-3 3-3s3 1.3 3 3v3h28v-3c0-1.7 1.3-3 3-3zM28 22h-7c-2.8 0-5 2.2-5 5v48c0 2.8 2.2 5 5 5h54c2.8 0 5-2.2 5-5V27c0-2.8-2.2-5-5-5h-7v3c0 1.7-1.3 3-3 3s-3-1.3-3-3v-3H34v3c0 1.7-1.3 3-3 3s-3-1.3-3-3v-3zm19.8 14c11.4 0 21.1 7 25.1 17-4 10-13.7 17-25.1 17s-21.1-7-25.1-17c4-10 13.7-17 25.1-17zm0 6c-7.7 0-14.7 4.2-18.3 10.8l-.2.2.1.2C33 59.6 39.8 63.8 47.3 64h.4c7.7 0 14.7-4.2 18.3-10.8l.1-.2-.1-.2C62.6 46.3 55.8 42.1 48.2 42h-.4zm.2 5c3.3 0 6 2.7 6 6s-2.7 6-6 6-6-2.7-6-6 2.7-6 6-6z"/>',
  'CalendarVisibleOutlinedIcon',
);
`},54852:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M61.9 12c3.1 0 5.8 2 6.7 4.9l2.2 7.1H77c6.1 0 11 4.9 11 11v40c0 6.1-4.9 11-11 11H19c-6.1 0-11-4.9-11-11V35c0-6.1 4.9-11 11-11h6.3l2.2-7.1c.9-2.9 3.6-4.9 6.7-4.9h27.7zM48 38c-8.3 0-15 6.7-15 15s6.7 15 15 15 15-6.7 15-15-6.7-15-15-15zm0 24c5 0 9-4 9-9s-4-9-9-9-9 4-9 9 4 9 9 9z"/>',
  'CameraFilledIcon',
);
`},34309:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m25.3 24 2.2-7.1c.9-2.9 3.6-4.9 6.7-4.9h27.7c3.1 0 5.8 2 6.7 4.9l2.2 7.1H77c6.1 0 11 4.9 11 11v40c0 6.1-4.9 11-11 11H19c-6.1 0-11-4.9-11-11V35c0-6.1 4.9-11 11-11h6.3zm2.2 6H19c-2.8 0-5 2.2-5 5v40c0 2.8 2.2 5 5 5h58c2.8 0 5-2.2 5-5V35c0-2.8-2.2-5-5-5h-8.5c-1.3 0-2.5-.9-2.9-2.1l-2.8-9.2c-.1-.4-.5-.7-1-.7H34.1c-.4 0-.8.3-1 .7l-2.8 9.2c-.3 1.2-1.5 2.1-2.8 2.1zM48 68c-8.3 0-15-6.7-15-15s6.7-15 15-15 15 6.7 15 15-6.7 15-15 15zm0-6c5 0 9-4 9-9s-4-9-9-9-9 4-9 9 4 9 9 9z"/>',
  'CameraOutlinedIcon',
);
`},33818:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M78 37H18v15h20c1.7 0 3 1.3 3 3 0 3.9 3.1 7 7 7s7-3.1 7-7c0-1.7 1.3-3 3-3h20V37zm0-6V21c0-2.8-2.2-5-5-5H23c-2.8 0-5 2.2-5 5v10h60zm0 27H60.7c-1.4 5.7-6.5 10-12.7 10s-11.3-4.3-12.7-10H18v17c0 2.8 2.2 5 5 5h50c2.8 0 5-2.2 5-5V58zM23 10h50c6.1 0 11 4.9 11 11v54c0 6.1-4.9 11-11 11H23c-6.1 0-11-4.9-11-11V21c0-6.1 4.9-11 11-11z"/>',
  'CardPackageOutlinedIcon',
);
`},55417:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M50 58.1c-.1.2-.3.3-.5.5-1.1.8-2.6.6-3.4-.5L32.5 40.8c-.3-.4-.5-.9-.5-1.4 0-1.3 1.1-2.4 2.5-2.4h27.1c.5 0 1.1.2 1.5.5 1.1.8 1.3 2.3.5 3.3L50 58.1z"/>',
  'CaretDownIcon',
);
`},49257:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M37.9 46c-.2.1-.3.3-.5.5-.8 1.1-.6 2.6.5 3.4l17.3 13.5c.4.3.9.5 1.4.5 1.3 0 2.4-1.1 2.4-2.5V34.5c0-.5-.2-1.1-.5-1.5-.8-1.1-2.3-1.3-3.3-.5L37.9 46z"/>',
  'CaretLeftIcon',
);
`},45789:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M58.1 46c.2.1.3.3.5.5.8 1.1.6 2.6-.5 3.4L40.8 63.5c-.4.3-.9.5-1.4.5-1.3 0-2.4-1.1-2.4-2.5v-27c0-.5.2-1.1.5-1.5.8-1.1 2.3-1.3 3.3-.5L58.1 46z"/>',
  'CaretRightIcon',
);
`},97267:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M50 37.9c-.1-.2-.3-.3-.5-.5-1.1-.8-2.6-.6-3.4.5L32.5 55.2c-.3.4-.5.9-.5 1.4 0 1.3 1.1 2.4 2.5 2.4h27.1c.5 0 1.1-.2 1.5-.5 1.1-.8 1.3-2.3.5-3.3L50 37.9z"/>',
  'CaretUpIcon',
);
`},93012:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8C25.9 8 8 25.9 8 48s17.9 40 40 40c7.3 0 14.4-2 20.5-5.7.2-.1.9-.5 1.9-1.1l9.8 2.7c2.2.6 4.3-1.4 3.7-3.7l-2.7-9.8c1-1.8 1.7-2.9 2-3.6C86.4 61.1 88 54.7 88 48 88 25.9 70.1 8 48 8zm9.6 51.5c1.3-1.1 3.2-.9 4.2.4 1.1 1.3.9 3.2-.4 4.2C57.7 67.3 53 69 48 69s-9.7-1.7-13.4-4.8c-1.3-1.1-1.4-3-.4-4.2 1.1-1.3 3-1.4 4.2-.4 2.7 2.2 6 3.5 9.6 3.5 3.6-.1 6.9-1.3 9.6-3.6z"/>',
  'ChatFilledIcon',
);
`},32679:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M81.2 70.4c1-1.8 1.7-2.9 2-3.6C86.4 61.1 88 54.7 88 48 88 25.9 70.1 8 48 8S8 25.9 8 48s17.9 40 40 40c7.3 0 14.4-2 20.5-5.7.2-.1.9-.5 1.9-1.1l9.8 2.7c2.2.6 4.3-1.4 3.7-3.7l-2.7-9.8zm-6.1.4 1.6 5.9-5.9-1.6c-.8-.2-1.6-.1-2.3.3-1.7 1-2.7 1.6-3 1.8C60.2 80.3 54.2 82 48 82c-18.8 0-34-15.2-34-34s15.2-34 34-34 34 15.2 34 34c0 5.7-1.4 11.2-4 16-.3.6-1.2 2.1-2.6 4.4-.4.8-.5 1.6-.3 2.4z"/>',
  'ChatOutlinedIcon',
);
`},42831:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m30.2 43.1 22.6 22.6c1.5 1.5 1 4-.9 4.9l-39.6 17c-2.5 1.1-5-1.5-3.9-3.9l17-39.6c.8-2 3.3-2.5 4.8-1zm-8.2 24-5.1 12 5.1-2.2v-9.8zm7.1-16.6L28 53.1v21.2l5-2.1V54.4l-3.9-3.9zm9.9 9.9v9.3l6.5-2.8-6.5-6.5zm50.2-7.3c.1.3.1.5 0 .8l-1.3 2.9c-.1.3-.1.5 0 .8l1.3 2.9c.2.5 0 1.1-.5 1.3-.3.1-.5.1-.8 0L85 60.6c-.3-.1-.5-.1-.8 0l-2.9 1.3c-.5.2-1.1 0-1.3-.5-.1-.3-.1-.5 0-.8l1.3-2.9c.1-.3.1-.5 0-.8L80 54c-.2-.5 0-1.1.5-1.3.3-.1.5-.1.8 0l2.9 1.3c.3.1.5.1.8 0l2.9-1.3c.5-.4 1.1-.1 1.3.4zm-14.6 0c1.5.7 2.1 2.5 1.3 4-.7 1.5-2.5 2.1-4 1.3-2.8-1.4-5.8-2-9.1-1.7-3 .3-5.2 1.5-6.9 3.7-1 1.3-2.9 1.6-4.2.6-1.3-1-1.6-2.9-.6-4.2 2.7-3.6 6.5-5.6 11.1-6.1 4.4-.3 8.6.5 12.4 2.4zm-9.8-21.4c1.1 1.1 1.2 2.9.1 4.1l-.1.2-17 17c-1.2 1.2-3.1 1.2-4.2 0-1.1-1.1-1.2-2.9-.1-4.1l.1-.1 17-17c1.1-1.2 3-1.2 4.2-.1zm-21.4-9.8c1.9 3.8 2.7 8 2.3 12.3-.4 4.6-2.5 8.4-6.1 11.1-1.3 1-3.2.7-4.2-.6-1-1.3-.7-3.2.6-4.2 2.2-1.7 3.4-3.9 3.7-6.9.3-3.2-.2-6.2-1.7-9.1-.7-1.5-.2-3.3 1.3-4 1.6-.7 3.4-.1 4.1 1.4zm32.5 18.7c.4 1.5-.5 3.1-2 3.6l-.2.1-3.9 1c-1.6.4-3.2-.5-3.7-2.1-.4-1.5.5-3.1 2-3.6l.2-.1 3.9-1c1.6-.4 3.2.5 3.7 2.1zm7.7-2.1c.4 1.5-.5 3.1-2 3.6l-.2.1-.4.1c-1.6.4-3.2-.5-3.7-2.1-.4-1.5.5-3.1 2-3.6l.2-.1.5-.1c1.5-.4 3.2.5 3.6 2.1zM55.9 20.6c1.5.4 2.5 2 2.2 3.5v.2l-1 3.9-.1.2c-.5 1.5-2.1 2.4-3.6 2-1.5-.4-2.5-2-2.2-3.5v-.2l1-3.9.1-.2c.5-1.5 2.1-2.4 3.6-2zm20.6-.1c.1.3.1.5 0 .8l-1.3 2.9c-.1.3-.1.5 0 .8l1.3 2.9c.2.5 0 1.1-.5 1.3-.3.1-.5.1-.8 0l-3-1.2c-.3-.1-.5-.1-.8 0l-2.9 1.3c-.5.2-1.1 0-1.3-.5-.1-.3-.1-.5 0-.8l1.3-2.9c.1-.3.1-.5 0-.8l-1.3-2.9c-.2-.5 0-1.1.5-1.3.3-.1.5-.1.8 0l2.9 1.3c.3.1.5.1.8 0l2.9-1.3c.6-.3 1.2-.1 1.4.4zM58 12.9c1.5.4 2.5 2 2.2 3.5v.2l-.2.5-.1.2c-.5 1.5-2.1 2.4-3.6 2-1.5-.4-2.5-2-2.2-3.5v-.2l.1-.5.1-.2c.5-1.5 2.1-2.4 3.7-2zM36 7.3l2.9 1.3c.3.1.5.1.8 0l2.9-1.3c.5-.2 1.1 0 1.3.5.1.3.1.5 0 .8l-1.3 2.9c-.1.3-.1.5 0 .8l1.3 2.9c.2.5 0 1.1-.5 1.3-.3.1-.5.1-.8 0l-2.9-1.3c-.3-.1-.5-.1-.8 0L36 16.6c-.5.2-1.1 0-1.3-.5-.1-.3-.1-.5 0-.8l1.3-2.9c.1-.3.1-.5 0-.8l-1.3-2.9c-.2-.5 0-1.1.5-1.3.2-.2.5-.2.8-.1z"/>',
  'CheerOutlinedIcon',
);
`},70629:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M19 13h58c6.1 0 11 4.9 11 11v48c0 6.1-4.9 11-11 11H19c-6.1 0-11-4.9-11-11V24c0-6.1 4.9-11 11-11zm0 6c-2.8 0-5 2.2-5 5v48c0 2.8 2.2 5 5 5h58c2.8 0 5-2.2 5-5V24c0-2.8-2.2-5-5-5H19zm15 26.9 2.1-6.8a3.037 3.037 0 0 1 5.8 1.8l-5 16c-.9 2.8-4.8 2.8-5.7 0l-5-16a3.037 3.037 0 0 1 5.8-1.8l2 6.8zM45 40c0-1.7 1.3-3 3-3s3 1.3 3 3v16c0 1.7-1.3 3-3 3s-3-1.3-3-3V40zm15 11v5c0 1.7-1.3 3-3 3s-3-1.3-3-3V40c0-1.7 1.3-3 3-3h6c3.9 0 7 3.1 7 7s-3.1 7-7 7h-3zm0-6h3c.6 0 1-.4 1-1s-.4-1-1-1h-3v2z"/>',
  'CinemaCardOutlinedIcon',
);
`},1257:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M81 80c1.7 0 3 1.3 3 3s-1.3 3-3 3H15c-1.7 0-3-1.3-3-3s1.3-3 3-3h66zm-4-70c6.1 0 11 4.9 11 11v50.7c0 2.2-1.8 4-4 4-1.3 0-2.6-.7-3.3-1.8L63 47c-4.1 2-9.1 3-15 3s-10.9-1-15-3L15.3 73.8c-1.2 1.8-3.7 2.4-5.5 1.1C8.7 74.3 8 73 8 71.7V21c0-6.1 4.9-11 11-11h58z"/>',
  'CinemaFilledIcon',
);
`},19809:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M81 80c1.7 0 3 1.3 3 3s-1.3 3-3 3H15c-1.7 0-3-1.3-3-3s1.3-3 3-3h66zm-4-70c6.1 0 11 4.9 11 11v50.7c0 2.2-1.8 4-4 4-1.3 0-2.6-.7-3.3-1.8L63 47c-4.1 2-9.1 3-15 3s-10.9-1-15-3L15.3 73.8c-1.2 1.8-3.7 2.4-5.5 1.1C8.7 74.3 8 73 8 71.7V21c0-6.1 4.9-11 11-11h58zm0 6H19c-2.8 0-5 2.2-5 5v44l15.5-23.6c.9-1.4 2.8-1.8 4.2-.9C37.1 42.8 41.9 44 48 44s10.9-1.2 14.3-3.5c1.4-.9 3.3-.5 4.2.9L82 65V21c0-2.8-2.2-5-5-5z"/>',
  'CinemaOutlinedIcon',
);
`},64964:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 88C25.9 88 8 70.1 8 48S25.9 8 48 8s40 17.9 40 40-17.9 40-40 40zm0-6c18.8 0 34-15.2 34-34S66.8 14 48 14 14 29.2 14 48s15.2 34 34 34z"/>',
  'CircleOutlinedIcon',
);
`},65660:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<g fill-rule="nonzero"><path d="M48.28 21.078c-11.934 0-22.961 6.248-28.93 16.389a32.247 32.247 0 0 0 0 32.78c5.966 10.14 16.996 16.388 28.93 16.388 18.445 0 33.4-14.677 33.4-32.78 0-18.1-14.955-32.777-33.4-32.777ZM5.331 53.855c0-15.052 8.187-28.966 21.472-36.497a43.657 43.657 0 0 1 42.948 0C83.04 24.888 91.224 38.8 91.224 53.855 91.227 77.135 72 96 48.28 96 24.56 96 5.332 77.132 5.332 53.855ZM68.544 1.607a4.83 4.83 0 0 1 6.739-.445l19.085 16.39a4.623 4.623 0 0 1 .454 6.609c-1.736 1.946-4.752 2.146-6.736.442L68.997 8.217a4.621 4.621 0 0 1-.453-6.607v-.003Z"/><path d="M27.396 1.578a4.827 4.827 0 0 0-3.27-1.563 4.868 4.868 0 0 0-3.453 1.128L1.625 17.23a4.49 4.49 0 0 0-.448 6.488 4.88 4.88 0 0 0 6.72.435l19.046-16.09a4.488 4.488 0 0 0 .453-6.488v.003Zm20.222 28.31c2.63 0 4.763 2.059 4.763 4.597v15.93l12.165 7.83c2.187 1.41 2.78 4.266 1.32 6.375-1.46 2.115-4.418 2.683-6.605 1.275L44.975 56.7a4.557 4.557 0 0 1-2.117-3.826V34.485c0-2.538 2.133-4.597 4.76-4.597Z"/></g>',
  'ClockOutlinedIcon',
);
`},26743:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m53.6 48 21.2 21.2c1.6 1.6 1.6 4.1 0 5.6-1.6 1.6-4.1 1.6-5.6 0L48 53.6 26.8 74.8c-1.6 1.6-4.1 1.6-5.6 0-1.6-1.6-1.6-4.1 0-5.6L42.4 48 21.2 26.8c-1.6-1.6-1.6-4.1 0-5.6s4.1-1.6 5.6 0L48 42.4l21.2-21.2c1.6-1.6 4.1-1.6 5.6 0 1.6 1.6 1.6 4.1 0 5.6L53.6 48z"/>',
  'CloseIcon',
);
`},71988:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m48 43.7 25.8-25.8c1.2-1.2 3.1-1.2 4.3 0 1.2 1.2 1.2 3.1 0 4.3L52.3 48l25.8 25.8c1.2 1.2 1.2 3.1 0 4.3s-3.1 1.2-4.3 0L48 52.3 22.2 78.1c-1.2 1.2-3.1 1.2-4.3 0-1.2-1.2-1.2-3.1 0-4.3L43.7 48 17.9 22.2c-1.2-1.2-1.2-3.1 0-4.3 1.2-1.2 3.1-1.2 4.3 0L48 43.7z"/>',
  'CloseLargeIcon',
);
`},69337:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M78.5 69c4.1 0 7.5 3.4 7.5 7.5v4c1.4.2 2.5 1.5 2.5 3 0 1.6-1.2 2.9-2.8 3H11.5c-1.7 0-3-1.3-3-3 0-1.5 1.1-2.7 2.5-3v-4c0-4.1 3.4-7.5 7.5-7.5s7.5 3.4 7.5 7.5v4h5v-4c0-4.1 3.2-7.4 7.3-7.5h.2c4.1 0 7.5 3.4 7.5 7.5v4h5v-4c0-4.1 3.2-7.4 7.3-7.5h.2c4.1 0 7.5 3.4 7.5 7.5v4h5v-4c0-4.1 3.2-7.4 7.3-7.5h.2zm-40 6c-.8 0-1.5.7-1.5 1.5V80h3v-3.5c0-.8-.6-1.4-1.4-1.5h-.1zm-20 0c-.8 0-1.5.7-1.5 1.5V80h3v-3.5c0-.8-.6-1.4-1.4-1.5h-.1zm40 0c-.8 0-1.5.7-1.5 1.5V80h3v-3.5c0-.8-.6-1.4-1.4-1.5h-.1zm20 0c-.8 0-1.5.7-1.5 1.5V80h3v-3.5c0-.8-.6-1.4-1.4-1.5h-.1zm.5-64c4.9 0 8.9 3.9 9 8.7V62c0 1.7-1.3 3-3 3-1.6 0-2.9-1.2-3-2.8V20c0-1.6-1.2-2.9-2.8-3H17c-1.6 0-2.9 1.2-3 2.8V62c0 1.7-1.3 3-3 3-1.6 0-2.9-1.2-3-2.8V20c0-4.9 3.9-8.9 8.7-9H79zM42.8 28.5c.7 0 1.5.2 2.1.6l16.5 10.3c1.9 1.2 2.4 3.6 1.3 5.5-.3.5-.8 1-1.3 1.3L44.9 56.4c-1.9 1.2-4.3.6-5.5-1.3-.4-.6-.6-1.4-.6-2.1V32.5c0-2.2 1.8-4 4-4zm2 7.6v13.4l10.7-6.7-10.7-6.7z"/>',
  'CloudBBOutlinedIcon',
);
`},85274:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m53 73.1 4.8-5.1c1.1-1.2 3-1.3 4.2-.1s1.3 3.1.1 4.3L53 81.9c-1.3 1.4-3.6 1.5-5 .1l-10.2-9.8c-1.2-1.2-1.2-3.1-.1-4.3 1.1-1.2 3-1.3 4.2-.1l4.9 4.7V48c0-1.7 1.3-3 3-3s3 1.4 3 3v25.1h.2zM48 13c11.5 0 21.4 8.1 24.3 19.4C81 32.5 88 39.9 88 49c0 9.1-7.1 16.6-15.9 16.6-1.7 0-3-1.4-3-3 0-1.7 1.3-3 3-3 5.5 0 9.9-4.7 9.9-10.5s-4.5-10.5-9.9-10.5c-.5 0-1.1 0-1.6.1-1.7.3-3.2-.9-3.5-2.5-1.5-9.8-9.5-17-19-17-6.9 0-13.2 3.9-16.6 10.1-.6 1-1.7 1.6-2.8 1.6h-.9c-7.5 0-13.6 6.4-13.6 14.4s6.1 14.4 13.7 14.4c1.7 0 3 1.4 3 3 0 1.7-1.3 3-3 3C16.8 65.6 8 56.4 8 45.1 8 34 16.5 25 27.1 24.6 31.7 17.5 39.5 13 48 13z"/>',
  'CloudDownloadOutlinedIcon',
);
`},47420:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M47.5 48.3c.3-.4.7-.7 1.1-1 1.4-.8 3.2-.6 4.4.6l9.1 9.6c1.1 1.2 1.1 3.1-.1 4.2s-3.1 1.1-4.2-.1l-4.8-5V80c0 1.7-1.3 3-3 3s-3-1.3-3-3V57.1l-4.9 4.7c-1.2 1.1-3.1 1.1-4.2-.1s-1.1-3.1.1-4.2l9.5-9.2zM48 13c11.5 0 21.4 8 24.3 19.2C81 32.3 88 39.6 88 48.6c0 9-7.1 16.4-15.9 16.4-1.7 0-3-1.3-3-3s1.3-3 3-3c5.5 0 9.9-4.6 9.9-10.4s-4.5-10.4-9.9-10.4c-.5 0-1.1 0-1.6.1-1.7.3-3.2-.8-3.5-2.5C65.5 26.2 57.4 19 48 19c-6.9 0-13.2 3.8-16.6 10-.6 1-1.7 1.6-2.8 1.5h-.9c-7.5 0-13.6 6.4-13.6 14.2S20.1 59 27.7 59c1.7 0 3 1.3 3 3s-1.3 3-3 3C16.8 65 8 55.9 8 44.8c0-11 8.5-19.9 19.1-20.2C31.7 17.4 39.5 13 48 13z"/>',
  'CloudUploadOutlinedIcon',
);
`},87292:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M77 12c6.1 0 11 4.9 11 11v50c0 6.1-4.9 11-11 11H19c-6.1 0-11-4.9-11-11V23c0-6.1 4.9-11 11-11h58zm5 26H14v35c0 2.8 2.2 5 5 5h58c2.8 0 5-2.2 5-5V38zm-47.9 9c1.3-1.1 3.2-.9 4.2.4l.1.2c.9 1.3.7 3.1-.5 4.1l-8.1 6.7 8.1 6.7c1.3 1.1 1.5 2.9.4 4.2-1.1 1.3-2.9 1.5-4.2.4L24.7 62c-2.3-1.9-2.3-5.3 0-7.2l9.4-7.8zm27.8 0 9.4 7.7c2.3 1.9 2.3 5.3 0 7.2l-9.4 7.7c-1.3 1.1-3.2.9-4.2-.4-1.1-1.3-.9-3.2.4-4.2l8.1-6.7-8.1-6.7c-1.2-1-1.4-2.8-.5-4.1l.1-.2c1-1.1 2.9-1.3 4.2-.3zm-12.6-1c1.6.2 2.8 1.7 2.7 3.3l-2 18c-.2 1.6-1.7 2.8-3.3 2.7s-2.8-1.7-2.7-3.3l2-18c.2-1.7 1.7-2.9 3.3-2.7zM77 18H19c-2.8 0-5 2.2-5 5v9h68v-9c0-2.8-2.2-5-5-5z"/>',
  'CodeOutlinedIcon',
);
`},51802:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M37 10h42c3.9 0 7 3.1 7 7v42c0 3.9-3.1 7-7 7H37c-3.9 0-7-3.1-7-7V17c0-3.9 3.1-7 7-7zm0 6c-.6 0-1 .4-1 1v42c0 .6.4 1 1 1h42c.6 0 1-.4 1-1V17c0-.6-.4-1-1-1H37zm23 56c0-1.7 1.3-3 3-3s3 1.3 3 3v7c0 3.9-3.1 7-7 7H17c-3.9 0-7-3.1-7-7V37c0-3.9 3.1-7 7-7h7c1.7 0 3 1.3 3 3s-1.3 3-3 3h-7c-.6 0-1 .4-1 1v42c0 .6.4 1 1 1h42c.6 0 1-.4 1-1v-7z"/>',
  'CopyOutlinedIcon',
);
`},71423:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M77 13c6.1 0 11 4.9 11 11v14c0 1.7-1.3 3-3 3-3.9 0-7 3.1-7 7s3.1 7 7 7c1.7 0 3 1.3 3 3v14c0 6.1-4.9 11-11 11H19c-6.1 0-11-4.9-11-11V58c0-1.7 1.3-3 3-3 3.9 0 7-3.1 7-7s-3.1-7-7-7c-1.7 0-3-1.3-3-3V24c0-6.1 4.9-11 11-11h58zM40.2 30.9c-1.1-1.1-2.9-1.3-4.1-.2l-.1.1c-1.1 1.1-1.3 2.9-.2 4.1l6.7 8.1h-4.7c-1.6.1-2.8 1.4-2.8 3v.2c.1 1.6 1.4 2.8 3 2.8h7.5v4h-7.7c-1.6.1-2.8 1.4-2.8 3v.2c.1 1.6 1.4 2.8 3 2.8h7.5v4.2c.1 1.6 1.4 2.8 3 2.8h.2c1.6-.1 2.8-1.4 2.8-3v-4h6.7c1.6-.1 2.8-1.4 2.8-3v-.2c-.1-1.6-1.4-2.8-3-2.8h-6.5v-4h6.7c1.6-.1 2.8-1.4 2.8-3v-.2c-.1-1.6-1.4-2.8-3-2.8h-4.4l6.7-8.1.1-.1c.9-1.3.7-3.1-.5-4.1-1.3-1.1-3.2-.9-4.2.4L48 40.3l-7.7-9.2-.1-.2z"/>',
  'CouponFilledIcon',
);
`},83126:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M77 13c6.1 0 11 4.9 11 11v14c0 1.7-1.3 3-3 3-3.9 0-7 3.1-7 7s3.1 7 7 7c1.7 0 3 1.3 3 3v14c0 6.1-4.9 11-11 11H19c-6.1 0-11-4.9-11-11V58c0-1.7 1.3-3 3-3 3.9 0 7-3.1 7-7s-3.1-7-7-7c-1.7 0-3-1.3-3-3V24c0-6.1 4.9-11 11-11h58zm0 6H19c-2.8 0-5 2.2-5 5v11.3c5.7 1.4 10 6.5 10 12.7s-4.3 11.3-10 12.7V72c0 2.8 2.2 5 5 5h58c2.8 0 5-2.2 5-5V60.7c-5.7-1.4-10-6.5-10-12.7s4.3-11.3 10-12.7V24c0-2.8-2.2-5-5-5zM36.1 30.7c1.3-1.1 3.2-.9 4.2.4l7.7 9.2 7.7-9.2c1.1-1.3 3-1.4 4.2-.4 1.3 1.1 1.4 3 .4 4.2L53.6 43H58c1.6 0 2.9 1.2 3 2.8v.2c0 1.7-1.3 3-3 3h-6.5v4H58c1.6 0 2.9 1.2 3 2.8v.2c0 1.7-1.3 3-3 3h-6.5v4c0 1.6-1.2 2.9-2.8 3h-.2c-1.7 0-3-1.3-3-3v-4H38c-1.6 0-2.9-1.2-3-2.8V56c0-1.7 1.3-3 3-3h7.5v-4H38c-1.6 0-2.9-1.2-3-2.8V46c0-1.7 1.3-3 3-3h4.4l-6.7-8.1c-1-1.2-.9-3 .2-4.1l.2-.1z"/>',
  'CouponOutlinedIcon',
);
`},88148:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M72.707 5.75A13.533 13.533 0 0 1 86.25 19.304v53.404A13.514 13.514 0 0 1 72.71 86.25h-53.4A13.535 13.535 0 0 1 5.75 72.708V19.304A13.556 13.556 0 0 1 19.31 5.753h.02l3.697.025a2.873 2.873 0 0 1-.02 5.746h-.02l-3.686-.027a7.814 7.814 0 0 0-7.805 7.807v9.454l.01.003 68.999.002v-9.46a7.774 7.774 0 0 0-2.278-5.524 7.743 7.743 0 0 0-5.515-2.289h-3.605a2.869 2.869 0 1 1-.003-5.737ZM11.506 34.507h-.01v38.2c0 2.086.815 4.041 2.29 5.516a7.76 7.76 0 0 0 5.525 2.281h53.4a7.737 7.737 0 0 0 5.513-2.281 7.74 7.74 0 0 0 2.28-5.515V34.509l-68.998-.002Zm46.955 6.205c1.094 0 2.092.613 2.576 1.58a2.805 2.805 0 0 1-.296 2.98c-.014.016-.715.927-1.755 2.477l-.256.384a72.424 72.424 0 0 0-3.528 5.927c-1.583 2.98-2.84 5.884-3.736 8.633-1.09 3.341-1.642 6.444-1.642 9.222 0 1.566-1.286 2.835-2.872 2.835-1.586 0-2.871-1.27-2.871-2.835 0-3.386.652-7.093 1.937-11.019 1.005-3.068 2.4-6.286 4.148-9.564a77.957 77.957 0 0 1 2.88-4.95h-17.59c-1.587 0-2.873-1.27-2.873-2.835 0-1.566 1.286-2.835 2.872-2.835ZM38.327 3.833c1.586 0 2.872 1.27 2.872 2.835v5.675c0 .752-.303 1.473-.842 2.004a2.89 2.89 0 0 1-2.03.83c-1.586 0-2.872-1.269-2.872-2.834V6.668c0-1.565 1.286-2.835 2.872-2.835Zm17.263 0c1.586 0 2.871 1.27 2.871 2.835v5.675c0 .752-.302 1.473-.84 2.004a2.89 2.89 0 0 1-2.031.83c-1.586 0-2.872-1.269-2.872-2.834V6.668c0-1.565 1.286-2.835 2.872-2.835Z"/>',
  'DateOutlinedIcon',
);
`},29945:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M19 24h-4c-1.7 0-3-1.3-3-3s1.3-3 3-3h66c1.7 0 3 1.3 3 3s-1.3 3-3 3H25v53c0 2.8 2.2 5 5 5h36c2.8 0 5-2.2 5-5V22.8c0-1.7 1.3-3 3-3s3 1.3 3 3V77c0 6.1-4.9 11-11 11H30c-6.1 0-11-4.9-11-11V24zm21-10c-1.7 0-3-1.3-3-3s1.3-3 3-3h16c1.7 0 3 1.3 3 3s-1.3 3-3 3H40zm-3 27c0-1.7 1.3-3 3-3s3 1.3 3 3v24c0 1.7-1.3 3-3 3s-3-1.3-3-3V41zm16 0c0-1.7 1.3-3 3-3s3 1.3 3 3v24c0 1.7-1.3 3-3 3s-3-1.3-3-3V41z"/>',
  'DeleteOutlinedIcon',
);
`},94084:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48.7 79.5c-2 .4-4.1.5-6.2.5-6.3 0-12.4-1.7-17.7-4.9-.2-.1-.7-.4-1.4-.8l-8.2 2.2c-2.2.6-4.3-1.4-3.7-3.7l2.2-8.1c-.8-1.4-1.4-2.4-1.7-2.9-2.6-5-4-10.5-4-16.3C8 26.4 23.4 11 42.5 11c17.4 0 31.8 12.9 34.2 29.6 7 4.3 11.3 12 11.3 20.4 0 4-1 7.9-2.8 11.3-.2.3-.5.8-.9 1.6l1.4 5c.6 2.2-1.4 4.3-3.7 3.7l-5-1.4c-.3.2-.5.3-.6.3-3.8 2.3-8 3.5-12.4 3.5-5.7 0-11.1-2-15.3-5.5zm7.4-2.3c2.4 1.2 5.1 1.8 7.9 1.8 3.3 0 6.5-.9 9.2-2.5.2-.1.8-.5 1.7-1 .7-.4 1.5-.5 2.3-.3l1.2.3-.3-1.2c-.2-.8-.1-1.6.3-2.3.8-1.3 1.2-2.1 1.4-2.5C81.3 66.9 82 64 82 61c0-4.8-1.9-9.3-5.1-12.6-1.1 13-9.3 23.9-20.8 28.8zM19.9 65l-1.2 4.3 4.3-1.2c.8-.2 1.6-.1 2.3.3 1.4.8 2.3 1.3 2.6 1.5 4.4 2.6 9.4 4 14.6 4C58.2 74 71 61.2 71 45.5S58.2 17 42.5 17 14 29.8 14 45.5c0 4.8 1.2 9.3 3.4 13.4.3.5 1 1.8 2.2 3.8.4.7.5 1.5.3 2.3zM55 35c1.7 0 3 1.3 3 3s-1.3 3-3 3H30c-1.7 0-3-1.3-3-3s1.3-3 3-3h25zM43 50c1.7 0 3 1.3 3 3s-1.3 3-3 3H30c-1.7 0-3-1.3-3-3s1.3-3 3-3h13z"/>',
  'DiscussOutlinedIcon',
);
`},44801:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m48 70.1 21.1-22.8c1.5-1.6 4-1.7 5.7-.2 1.6 1.5 1.7 4 .2 5.7l-24 26a4.05 4.05 0 0 1-5.9 0l-24-26c-1.5-1.6-1.4-4.2.2-5.7 1.6-1.5 4.2-1.4 5.7.2l21 22.8z"/><path d="m48 40.1 21.1-22.8c1.5-1.6 4-1.7 5.7-.2s1.7 4 .2 5.7l-24 26a4.05 4.05 0 0 1-5.9 0l-24-26c-1.5-1.6-1.4-4.2.2-5.7s4.2-1.4 5.7.2l21 22.8z" opacity=".6"/>',
  'DoubleArrowDownTwoToneIcon',
);
`},34752:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m26 48 22.8 21.1c1.6 1.5 1.7 4 .2 5.7-1.5 1.6-4 1.7-5.7.2l-26-24a4.05 4.05 0 0 1 0-5.9l26-24c1.6-1.5 4.2-1.4 5.7.2 1.5 1.6 1.4 4.2-.2 5.7L26 48z"/><path d="m56 48 22.8 21.1c1.6 1.5 1.7 4 .2 5.7-1.5 1.7-4 1.7-5.7.2l-26-24a4.05 4.05 0 0 1 0-5.9l26-24c1.6-1.5 4.2-1.4 5.7.2 1.5 1.6 1.4 4.2-.2 5.7L56 48z" opacity=".6"/>',
  'DoubleArrowLeftTwoToneIcon',
);
`},92811:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M70.1 48.1 47.3 27c-1.6-1.5-1.7-4-.2-5.7 1.5-1.6 4-1.7 5.7-.2l26 24c1.7 1.6 1.7 4.3 0 5.9l-26 24c-1.6 1.5-4.2 1.4-5.7-.2s-1.4-4.2.2-5.7l22.8-21z"/><path d="M40.1 48.1 17.3 27c-1.6-1.5-1.7-4-.2-5.7s4-1.7 5.7-.2l26 24c1.7 1.6 1.7 4.3 0 5.9l-26 24c-1.6 1.5-4.2 1.4-5.7-.2s-1.4-4.2.2-5.7l22.8-21z" opacity=".6"/>',
  'DoubleArrowRightTwoToneIcon',
);
`},643:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48.1 26 27 48.8c-1.5 1.6-4 1.7-5.7.2-1.6-1.5-1.7-4-.2-5.7l24-26c1.6-1.7 4.3-1.7 5.9 0l24 26c1.5 1.6 1.4 4.2-.2 5.7s-4.2 1.4-5.7-.2L48.1 26z"/><path d="M48.1 56 27 78.8c-1.5 1.6-4 1.7-5.7.2s-1.7-4-.2-5.7l24-26c1.6-1.7 4.3-1.7 5.9 0l24 26c1.5 1.6 1.4 4.2-.2 5.7s-4.2 1.4-5.7-.2L48.1 56z" opacity=".6"/>',
  'DoubleArrowUpTwoToneIcon',
);
`},58417:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm0 6c-18.8 0-34 15.2-34 34s15.2 34 34 34 34-15.2 34-34-15.2-34-34-34zm11 19c5.5 0 10 4.5 10 10 0 2.8-1.3 5.5-3.5 7.2l-6 4.8H67c1.7 0 3 1.3 3 3s-1.3 3-3 3H51c-2.8 0-4.1-3.6-1.9-5.3l12.7-10.1c.8-.7 1.2-1.6 1.2-2.6 0-2.2-1.8-4-4-4s-4 1.8-4 4c0 1.7-1.3 3-3 3s-3-1.3-3-3c0-5.5 4.5-10 10-10zM26.9 43.9c1.2-1.2 3.1-1.2 4.2 0l3.9 3.9 3.9-3.9c1.1-1.1 2.9-1.2 4.1-.1l.1.1c1.2 1.2 1.2 3.1 0 4.2L39.2 52l3.9 3.9c1.1 1.1 1.2 2.9.1 4.1l-.1.1c-1.2 1.2-3.1 1.2-4.2 0L35 56.2l-3.9 3.9c-1.1 1.1-2.9 1.2-4.1.1l-.1-.1c-1.2-1.2-1.2-3.1 0-4.2l3.9-3.9-3.9-3.9c-1.1-1.1-1.2-2.9-.1-4.1l.1-.1z"/>',
  'DoubleCircleOutlinedIcon',
);
`},79566:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m27.3 49.2 19.1 26.6c.6.9 1.9 1.1 2.8.5.2-.1.3-.3.5-.5l19.1-26.6c.6-.9.4-2.1-.5-2.8-.3-.2-.7-.4-1.2-.4H54V20c0-1.1-.9-2-2-2h-8c-1.1 0-2 .9-2 2v26H28.9c-1.1 0-2 .9-2 2 0 .4.1.8.4 1.2z"/>',
  'DownIcon',
);
`},93176:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M69.3 8c2.8 0 5.1 2.2 5.1 5 0 1.7 1.3 3 3 3h.4c2.8 0 5.1 2.2 5.1 5v8c0 2.8-2.3 5-5.1 5h-1.1l-3.2 43.8c-.4 5.7-5.2 10.2-11 10.2H33.4c-5.8 0-10.5-4.4-11-10.2L19.2 34h-1.1c-2.8 0-5.1-2.2-5.1-5v-8c0-2.8 2.3-5 5.1-5h.4c1.7 0 3-1.3 3-3 0-2.8 2.3-5 5.1-5h42.7zM48 43c-5 0-9 4-9 9s4 9 9 9 9-4 9-9-4-9-9-9z"/>',
  'DrinkFilledIcon',
);
`},92193:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M69 8c2.7 0 4.9 2.1 5 4.8v.4c.1 1.6 1.4 2.8 3 2.8h1c2.8 0 5 2.2 5 5v8c0 2.8-2.2 5-5 5h-1.2l-3.2 43.8c-.4 5.6-5 10-10.7 10.2H33.4c-5.8 0-10.5-4.4-11-10.2L19.2 34H18c-2.7 0-4.9-2.1-5-4.8V21c0-2.8 2.2-5 5-5h1c1.6 0 2.9-1.3 3-2.8v-.4c.1-2.7 2.3-4.8 5-4.8h42zm1.8 26H25.2l3.2 43.4c.2 2.5 2.2 4.5 4.8 4.6h29.3c2.6 0 4.8-2 5-4.6L70.8 34zM77 22c-4.5 0-8.3-3.3-8.9-7.7V14H27.9v.1c-.5 4.4-4.2 7.8-8.7 7.9H19v6h58v-6z"/>',
  'DrinkOutlinedIcon',
);
`},20494:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M84 82c1.7 0 3 1.4 3 3 0 1.7-1.3 3-3 3H12c-1.7 0-3-1.4-3-3 0-1.7 1.3-3 3-3h72zM56.1 22.3l14.2 14.3c.8.8.8 2 0 2.8L39.8 70.1c-2 2-4.5 3.4-7.3 4.1l-14.3 3.2c-2.2.5-4.2-1.6-3.5-3.8l4.1-13.9c.7-2.4 2-4.6 3.8-6.4l30.7-30.9c.7-.8 2-.8 2.8-.1zm22.7-10.1 1.4 1.4c4.3 4.3 4.3 11.3 0 15.7l-3 3c-.8.8-2 .8-2.8 0L60.3 18.1c-.8-.8-.8-2 0-2.8l3-3c4.3-4.4 11.2-4.4 15.5-.1z"/>',
  'EditFilledIcon',
);
`},33085:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M84 81c1.7 0 3 1.3 3 3s-1.3 3-3 3H12c-1.7 0-3-1.3-3-3s1.3-3 3-3h72zm-5.6-68.8 1.4 1.4c4.3 4.3 4.3 11.3 0 15.6L39.3 69.7c-2 2-4.6 3.4-7.3 4l-14.3 3.2c-2.2.5-4.2-1.6-3.5-3.8l4.1-13.8c.7-2.4 2-4.6 3.8-6.4l40.8-40.8c4.2-4.2 11.2-4.2 15.5.1zM59.7 23.8 26.2 57.3c-1.1 1.1-1.8 2.4-2.3 3.8L21.3 70l9.3-2.1c1.7-.4 3.2-1.2 4.4-2.4l33.1-33.1-8.4-8.6zm7.3-7.3-3.1 3.1 8.5 8.5 3.1-3.1c2-2 2-5.1 0-7.1l-1.4-1.4c-1.9-2-5.1-2-7.1 0z"/>',
  'EditOutlinedIcon',
);
`},69742:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c6.7 0 15 5.4 21.5 13.8C76.7 31 81 42.7 81 55c0 19.9-13.9 33-33 33S15 74.9 15 55c0-12.3 4.3-24 11.5-33.2C33 13.4 41.3 8 48 8zm0 6c-4.5 0-11.3 4.4-16.8 11.5C24.9 33.7 21 44.1 21 55c0 16.5 11.2 27 27 27s27-10.5 27-27c0-10.9-3.9-21.3-10.2-29.5C59.3 18.4 52.5 14 48 14zm-7 49c2.8 0 5 2.2 5 5s-2.2 5-5 5-5-2.2-5-5 2.2-5 5-5zm-9-12c2.2 0 4 1.8 4 4s-1.8 4-4 4-4-1.8-4-4 1.8-4 4-4z"/>',
  'EggOutlinedIcon',
);
`},34773:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm-8.1 27.8c-1.1-1.1-2.9-1.1-4.1 0s-1.1 2.9 0 4.1l8.1 8.1-8.1 8.1c-1.1 1.1-1.1 2.9 0 4.1s2.9 1.1 4.1 0l8.1-8.1 8.1 8.1c1.1 1.1 2.9 1.1 4.1 0s1.1-2.9 0-4.1L52.1 48l8.1-8.1c1.1-1.1 1.1-2.9 0-4.1s-2.9-1.1-4.1 0L48 43.9l-8.1-8.1z"/>',
  'ErrorCircleFilledIcon',
);
`},85084:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 88c22.1 0 40-17.9 40-40S70.1 8 48 8 8 25.9 8 48s17.9 40 40 40zm16.3-56.3c2 2 2 5.1 0 7.1L55.1 48l9.2 9.2c2 2 2 5.1 0 7.1s-5.1 2-7.1 0L48 55.1l-9.2 9.2c-2 2-5.1 2-7.1 0s-2-5.1 0-7.1l9.2-9.2-9.2-9.2c-2-2-2-5.1 0-7.1s5.1-2 7.1 0l9.2 9.2 9.2-9.2c1.9-1.9 5.1-1.9 7.1 0z"/>',
  'ErrorCircleFilledBoldIcon',
);
`},47853:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm0 6c-18.8 0-34 15.2-34 34s15.2 34 34 34 34-15.2 34-34-15.2-34-34-34zm4.1 34 8.1 8.1c1.1 1.1 1.1 2.9 0 4.1s-2.9 1.1-4.1 0L48 52.1l-8.1 8.1c-1.1 1.1-2.9 1.1-4.1 0s-1.1-2.9 0-4.1l8.1-8.1-8.1-8.1c-1.1-1.1-1.1-2.9 0-4.1s2.9-1.1 4.1 0l8.1 8.1 8.1-8.1c1.1-1.1 2.9-1.1 4.1 0s1.1 2.9 0 4.1L52.1 48z"/>',
  'ErrorCircleOutlinedIcon',
);
`},54458:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M66 12c1.7 0 3 1.3 3 3s-1.3 3-3 3h-2v15.1c0 .2 0 .3.1.4l17 34.7c2.7 5.5.4 12-5 14.7-1.5.7-3.2 1.1-4.8 1.1H24.8c-6.1 0-11-4.9-11-11 0-1.7.4-3.3 1.1-4.8l17-34.7c.1-.1.1-.3.1-.4V18h-2c-1.6 0-2.9-1.2-3-2.8V15c0-1.7 1.3-3 3-3h36zm4.9 49H25.1l-4.8 9.8c-.3.7-.5 1.4-.5 2.2 0 2.8 2.2 5 5 5h46.4c.8 0 1.5-.2 2.2-.5 2.5-1.2 3.5-4.2 2.3-6.7L70.9 61zM58 18H38v15.1c0 1.1-.2 2.1-.7 3.1L28.1 55H68l-9.2-18.8c-.5-1-.7-2-.7-3.1V18z"/>',
  'ExperimentOutlinedIcon',
);
`},53698:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm14 20.9-20.3 7.3c-2.5.9-4.5 2.9-5.4 5.4L28.9 62c-.7 2.1.3 4.4 2.4 5.1.9.3 1.8.3 2.7 0l20.3-7.3c2.5-.9 4.5-2.9 5.4-5.4L67.1 34c.7-2.1-.3-4.4-2.4-5.1-.9-.3-1.8-.3-2.7 0zM48 53c2.8 0 5-2.2 5-5s-2.2-5-5-5-5 2.2-5 5 2.2 5 5 5z"/>',
  'ExploreCircleFilledIcon',
);
`},35886:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm0 6c-18.8 0-34 15.2-34 34s15.2 34 34 34 34-15.2 34-34-15.2-34-34-34zm14 14.9c.9-.3 1.8-.3 2.7 0 2.1.7 3.2 3 2.4 5.1l-7.3 20.3c-.9 2.5-2.9 4.5-5.4 5.4L34 67.1c-.9.3-1.8.3-2.7 0-2.1-.7-3.2-3-2.4-5.1l7.3-20.3c.9-2.5 2.9-4.5 5.4-5.4L62 28.9zM60 36l-16.3 5.9c-.8.3-1.5 1-1.8 1.8L36 60l16.3-5.9c.8-.3 1.5-1 1.8-1.8L60 36z"/>',
  'ExploreCircleOutlinedIcon',
);
`},77589:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m21.8 17.6 56.6 56.6-4.2 4.2-56.6-56.6 4.2-4.2zm-1.3 12.8 10.8 10.8c-.8 2.1-1.3 4.4-1.3 6.8 0 9.9 8.1 18 18 18 2.4 0 4.7-.5 6.8-1.3l9.3 9.3C59 76.7 53.6 78 48 78c-14.7 0-27.8-9.3-39.2-27.3-1-1.6-1-3.7 0-5.3 3.7-6 7.7-10.9 11.7-15zM48 18c14.7 0 27.8 9.3 39.2 27.3 1 1.6 1 3.7 0 5.3-3.8 5.9-7.7 10.9-11.8 14.9L64.7 54.8c.9-2.1 1.3-4.4 1.3-6.8 0-9.9-8.1-18-18-18-2.4 0-4.7.5-6.8 1.3L31.9 22c5.1-2.7 10.5-4 16.1-4zM38 47.9 48.1 58H48c-5.4 0-9.8-4.3-10-9.7v-.4zM48 38c5.5 0 10 4.5 10 10v.1L48 38z"/>',
  'EyeClosedFilledIcon',
);
`},25424:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 18c14.7 0 27.8 9.3 39.2 27.3 1 1.6 1 3.7 0 5.3C75.8 68.7 62.7 78 48 78S20.2 68.7 8.8 50.7c-1-1.6-1-3.7 0-5.3C20.2 27.3 33.3 18 48 18zm0 12c-9.9 0-18 8.1-18 18s8.1 18 18 18 18-8.1 18-18-8.1-18-18-18zm0 28c5.5 0 10-4.5 10-10s-4.5-10-10-10-10 4.5-10 10 4.5 10 10 10z"/>',
  'EyeFilledIcon',
);
`},44260:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 78c-14.7 0-27.8-9.3-39.2-27.3-1-1.6-1-3.7 0-5.3C20.2 27.3 33.3 18 48 18s27.8 9.3 39.2 27.3c1 1.6 1 3.7 0 5.3C75.8 68.7 62.7 78 48 78zm0-54c-12.1 0-23.4 7.9-33.8 24C24.6 64.1 35.9 72 48 72c12.1 0 23.4-7.9 33.8-24C71.4 31.9 60.1 24 48 24zm0 38c-7.8 0-14.1-6.3-14.1-14S40.2 34 48 34s14.1 6.3 14.1 14S55.8 62 48 62zm0-6c4.5 0 8.1-3.6 8.1-8s-3.6-8-8.1-8-8.1 3.6-8.1 8 3.6 8 8.1 8z"/>',
  'EyeOutlinedIcon',
);
`},79841:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M45.5 72v-4.1C30.1 66.6 18 53.7 18 38 18 21.4 31.4 8 48 8s30 13.4 30 30c0 15.4-11.6 28.1-26.5 29.8V72H60c1.7 0 3 1.3 3 3s-1.3 3-3 3h-8.5v7.2c0 1.7-1.3 3-3 3s-3-1.3-3-3V78H36c-1.7 0-3-1.3-3-3s1.3-3 3-3h9.5zM48 62c13.3 0 24-10.7 24-24S61.3 14 48 14 24 24.7 24 38s10.7 24 24 24z"/>',
  'FemaleOutlinedIcon',
);
`},24766:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path class="st0" d="M38.2 13.9v3.5H59v-3.5c0-2.2 1.8-4 4-4s4 1.8 4 4v3.5c5.4 0 10.1 2 13.9 5.9 3.9 3.9 5.9 8.6 5.9 14.1v28.8c0 5.5-2 10.2-5.9 14.1-3.9 3.9-8.6 5.9-14.1 5.9H30.4c-5.5 0-10.2-2-14.1-5.9-3.9-3.9-5.9-8.6-5.9-14.1V37.4c0-5.5 2-10.2 5.9-14.1 3.9-3.9 8.5-5.8 13.9-5.9v-3.5c0-2.2 1.8-4 4-4s4 1.8 4 4Zm-8 11.5c-3.2 0-6 1.2-8.3 3.5-2.3 2.3-3.5 5.2-3.5 8.5v1.4h60.4v-1.4c0-3.3-1.2-6.1-3.5-8.5-2.3-2.3-5-3.5-8.3-3.5V28c0 2.2-1.8 4-4 4s-4-1.8-4-4v-2.6H38.2V28c0 2.2-1.8 4-4 4s-4-1.8-4-4v-2.6Zm48.6 21.4H18.4v19.4c0 3.3 1.2 6.1 3.5 8.5 2.3 2.3 5.2 3.5 8.5 3.5h36.4c3.3 0 6.1-1.2 8.5-3.5 2.3-2.3 3.5-5.2 3.5-8.5V46.8ZM32.9 63.4H52.7c2.2 0 4-1.8 4-4s-1.8-4-4-4H32.9c-2.2 0-4 1.8-4 4s1.8 4 4 4Z"/>',
  'FilmSheetIcon',
);
`},48614:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m60.6 48 21.1-28.8c2.3-3.1 1.6-7.5-1.5-9.8C78.9 8.5 77.5 8 76 8H20c-3.9 0-7 3.1-7 7 0 1.5.5 2.9 1.4 4.1l21 28.9v37c0 1.7 1.3 3 3 3s3-1.3 3-3V47c0-.6-.2-1.3-.6-1.8L19.2 15.6c-.1-.2-.2-.4-.2-.6 0-.6.4-1 1-1h56c.2 0 .4.1.6.2.4.3.5 1 .2 1.4L55.2 45.2c-.4.5-.6 1.1-.6 1.8v29.6c0 1.7 1.3 3 3 3s3-1.3 3-3V48z"/>',
  'FilterOutlinedIcon',
);
`},24171:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M70.2 73.2c0 1.7-1.3 3-3 3s-3-1.3-3-3V60.6c0-9.3-7.5-16.8-16.8-16.8s-16.8 7.5-16.8 16.8v10.8c0 1.7-1.3 3-3 3s-3-1.3-3-3V60.6c0-12.6 10.2-22.8 22.8-22.8S70.2 48 70.2 60.6v12.6zm14.1-47c1.1 1.3.9 3.2-.4 4.2-1.3 1.1-3.2.9-4.2-.4-7.9-9.4-19.6-15-32.3-15-12.1 0-23.3 5.1-31.2 13.9-1.1 1.2-3 1.3-4.2.2s-1.3-3-.2-4.2C20.8 14.8 33.7 9 47.4 9c14.5 0 27.8 6.4 36.9 17.2zm-1.4 32.6c0 1.7-1.3 3-3 3s-3-1.3-3-3c0-12.2-7.5-23-18.7-27.4-1.5-.6-2.3-2.3-1.7-3.9s2.3-2.3 3.9-1.7c13.4 5.3 22.5 18.3 22.5 33zM47.4 23.4c1.7 0 3 1.3 3 3s-1.3 3-3 3C31.2 29.4 18 42.6 18 58.8c0 1.7-1.3 3-3 3s-3-1.3-3-3c0-19.6 15.9-35.4 35.4-35.4zm0 34.8c-1.3 0-2.4 1-2.4 2.4v1.9c0 1.5.1 3 .1 4.3 0 1.9 0 3.4-.1 4.6-.3 3.9-1.4 7.4-3 10.3-.7 1.3-1.4 2.4-2.2 3.3-.5.6-.9 1-1.2 1.2-1.2 1.1-3.1 1-4.2-.2s-1-3.1.2-4.2l.1-.1.5-.5c.5-.6 1.1-1.4 1.6-2.3 1.2-2.2 2-4.8 2.3-7.9.1-1 .1-2.4.1-4.1 0-1.3 0-2.8-.1-4.2v-2c0-4.6 3.8-8.4 8.4-8.4s8.4 3.8 8.4 8.4v16c0 1.7-1.3 3-3 3s-3-1.3-3-3v-16c-.1-1.4-1.1-2.5-2.5-2.5z"/>',
  'FingerprintOutlinedIcon',
);
`},36269:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M39.7 88S4.2 80.2 20.1 41.5c0 0 3.6 4.3 3.1 6.4 0 0 2.8-9.8 8.9-15.6 5.2-5 10.5-19.1 5.6-24.2 0 0 24.3 5.1 27 30.6 0 0 3.1-8.1 9.5-8.9 0 0-2 4.5 0 11.2 0 0 20.1 34.4-14.5 46.1 0 0 10.4-11.8-11.6-32 0 0-5.2 10.8-8.3 14.7-.1-.3-8.8 9.4-.1 18.2z"/>',
  'FireFilledIcon',
);
`},84092:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m33 59.4-11.6-9.9c-1.6-1.3-2.4-3.3-2.4-5.3V30c0-3.9 3.1-7 7-7h44c3.9 0 7 3.1 7 7v14.2c0 2-.9 4-2.4 5.3L63 59.4V84c0 3.9-3.1 7-7 7H40c-3.9 0-7-3.1-7-7V59.4zM26 29c-.6 0-1 .4-1 1v14.2c0 .3.1.6.3.8l11.9 10.2c1.1.9 1.7 2.3 1.7 3.8v25c0 .6.4 1 1 1h16c.6 0 1-.4 1-1V58.9c0-1.5.6-2.8 1.7-3.8l11.9-10.2c.2-.2.3-.5.3-.8V30c0-.6-.4-1-1-1H26zm19 30c0-1.7 1.3-3 3-3s3 1.3 3 3v8c0 1.7-1.3 3-3 3s-3-1.3-3-3v-8zm0-51c0-1.7 1.3-3 3-3s3 1.3 3 3v8c0 1.7-1.3 3-3 3s-3-1.3-3-3V8zm24.4 1c.8-1.4 2.7-1.9 4.1-1.1s1.9 2.7 1.1 4.1l-4 6.9c-.8 1.4-2.7 1.9-4.1 1.1-1.4-.8-1.9-2.7-1.1-4.1l4-6.9zM26.6 9l4 6.9c.8 1.4.3 3.3-1.1 4.1-1.4.8-3.3.3-4.1-1.1l-4-6.9c-.8-1.4-.3-3.3 1.1-4.1s3.3-.3 4.1 1.1z"/>',
  'FlashlightOnOutlinedIcon',
);
`},20711:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m33 59.4-11.6-9.9c-1.6-1.3-2.4-3.3-2.4-5.3V30c0-3.9 3.1-7 7-7h44c3.9 0 7 3.1 7 7v14.2c0 2-.9 4-2.4 5.3L63 59.4V84c0 3.9-3.1 7-7 7H40c-3.9 0-7-3.1-7-7V59.4zM26 29c-.6 0-1 .4-1 1v14.2c0 .3.1.6.3.8l11.9 10.2c1.1.9 1.7 2.3 1.7 3.8v25c0 .6.4 1 1 1h16c.6 0 1-.4 1-1V58.9c0-1.5.6-2.8 1.7-3.8l11.9-10.2c.2-.2.3-.5.3-.8V30c0-.6-.4-1-1-1H26zm19 30c0-1.7 1.3-3 3-3s3 1.3 3 3v8c0 1.7-1.3 3-3 3s-3-1.3-3-3v-8z"/>',
  'FlashlightOutlinedIcon',
);
`},13699:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M85.3 35.6c1.8 3.4 2.7 7.1 2.7 11 0 13.6-11.5 24.5-25.6 24.7H33.5l5.8 6.7c1 1.2.9 3-.2 4.1l-.1.2c-1.2 1-3 .9-4.1-.2l-.1-.1-10-11.7c-1.6-1.9-.3-4.8 2.1-5h35.2c11.1 0 20-8.4 20-18.7 0-2.9-.7-5.6-2-8.2-.8-1.5-.2-3.3 1.3-4 1.4-.8 3.2-.3 3.9 1.2zM61 10.8l.1.1 10 11c1.7 1.9.5 4.9-2 5l-.1.1H34c-11.1 0-20 8.6-20 19.2 0 3 .7 5.8 2 8.4.8 1.5.2 3.3-1.3 4-1.5.8-3.3.2-4-1.3C8.9 53.9 8 50.1 8 46.2c0-13.8 11.4-25 25.6-25.2h28.6l-5.5-6c-1.1-1.2-1-3 .1-4.1l.1-.1c1.1-1 2.8-1 4-.1l.1.1z"/>',
  'FlipOutlinedIcon',
);
`},46605:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M74.2 17.9c1.2-1.2 3.1-1.2 4.2 0 8 8 12.6 18.9 12.6 30.4 0 11.6-4.6 22.4-12.6 30.4-1.2 1.2-3.1 1.2-4.2 0s-1.2-3.1 0-4.2C81.1 67.6 85 58.2 85 48.3c0-10-3.9-19.3-10.8-26.2-1.2-1.1-1.2-3 0-4.2zm-56.6 0c1.2-1.2 3.1-1.2 4.2 0 1.2 1.2 1.2 3.1 0 4.2C14.9 29 11 38.3 11 48.3c0 9.9 3.9 19.3 10.8 26.2 1.2 1.2 1.2 3.1 0 4.2-1.2 1.2-3.1 1.2-4.2 0C9.6 70.7 5 59.8 5 48.3c0-11.6 4.6-22.4 12.6-30.4zM31 26.8c1.2 1.2 1.2 3.1 0 4.2-4.5 4.5-7 10.5-7 17s2.6 12.5 7 17c1.2 1.2 1.2 3.1 0 4.2-1.2 1.2-3.1 1.2-4.2 0C21.2 63.6 18 56.1 18 48s3.2-15.6 8.8-21.2c1.1-1.2 3-1.2 4.2 0zm38.2 0C74.8 32.4 78 39.9 78 48s-3.2 15.6-8.8 21.2c-1.2 1.2-3.1 1.2-4.2 0-1.2-1.2-1.2-3.1 0-4.2 4.5-4.5 7-10.5 7-17s-2.6-12.5-7-17c-1.2-1.2-1.2-3.1 0-4.2 1.1-1.2 3-1.2 4.2 0zM53.1 36C59.8 36 64 41.4 64 48.3c0 5.4-4.5 10.9-13.1 17-1.7 1.2-4 1.2-5.7 0-8.6-6-13.1-11.6-13.1-17C32 41.4 36.2 36 42.9 36c2 0 3.5.6 5.1 1.7 1.6-1.1 3.1-1.7 5.1-1.7zm0 6c-.8 0-1.4.3-2.6 1.4-.1.1-.5.4-.6.5-1.1 1-2.8 1-3.9 0-.1-.1-.5-.5-.6-.5-1.2-1.1-1.8-1.4-2.6-1.4-3 0-4.9 2.4-4.9 6.3 0 2.8 3.2 6.8 10 11.7 6.8-4.8 10-8.9 10-11.7.1-3.9-1.8-6.3-4.8-6.3z"/>',
  'FollowOutlinedIcon',
);
`},71826:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M76 13c6.1 0 11 4.9 11 11v48c0 6.1-4.9 11-11 11H22c-6.1 0-11-4.9-11-11V24c0-6.1 4.9-11 11-11h54zm0 6H22c-2.8 0-5 2.2-5 5v48c0 2.8 2.2 5 5 5h54c2.8 0 5-2.2 5-5V24c0-2.8-2.2-5-5-5zM58.6 50.3 69 60.8v-2.5c0-1.6 1.2-2.9 2.8-3h.2c1.7 0 3 1.3 3 3v10c0 1.7-1.3 3-3 3H62c-1.7 0-3-1.3-3-3s1.3-3 3-3h3L54.3 54.6c-1.2-1.2-1.2-3.1 0-4.2s3.1-1.2 4.3-.1zM36.4 24.4c1.7 0 3 1.3 3 3s-1.3 3-3 3h-3l10.7 10.7c1.2 1.2 1.2 3.1 0 4.2-1.2 1.2-3.1 1.2-4.2 0L29.4 34.9v2.5c0 1.6-1.2 2.9-2.8 3h-.2c-1.7 0-3-1.3-3-3v-10c0-1.7 1.3-3 3-3h10z"/>',
  'FullScreenOutlinedIcon',
);
`},97698:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M67 22c4.4 0 8 3.6 8 8v55c0 2.5-2.8 3.9-4.8 2.4L64 82.8 58.4 87c-1.4 1-3.4 1-4.8-.1L48 82.8 42.4 87c-1.4 1-3.4 1-4.8-.1L32 82.8l-6.2 4.7c-2 1.5-4.8.1-4.8-2.4V30c0-4.4 3.6-8 8-8h38zM51 55.2H39c-1.7 0-3 1.3-3 3s1.3 3 3 3h12c1.7 0 3-1.3 3-3 0-1.6-1.3-3-3-3zm6-13H39c-1.7 0-3 1.3-3 3s1.3 3 3 3h18c1.7 0 3-1.3 3-3 0-1.6-1.3-3-3-3zM78 8c5.5 0 10 4.5 10 10v20c0 3.3-2.7 6-6 6h-3V28c0-5.4-4.3-9.8-9.7-10H27c-5.4 0-9.8 4.3-10 9.7V44h-3c-3.3 0-6-2.7-6-6V18c0-5.5 4.5-10 10-10h60z"/>',
  'GetTicketsFilledIcon',
);
`},15913:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M77 8c6.1 0 11 4.9 11 11v14c0 6.1-4.9 11-11 11h-2v41c0 2.5-2.8 3.9-4.8 2.4L64 82.8 58.4 87c-1.4 1-3.4 1-4.8-.1L48 82.8 42.4 87c-1.4 1-3.4 1-4.8-.1L32 82.8l-6.2 4.7c-2 1.5-4.8.1-4.8-2.4V44h-2c-6 0-10.8-4.8-11-10.7V19c0-6.1 4.9-11 11-11h58zm-9 20H28c-.6 0-1 .4-1 1v50l2.6-1.9c1.4-1.1 3.4-1.1 4.8 0l5.6 4.2 5.6-4.2c1.4-1.1 3.4-1.1 4.8 0l5.6 4.2 5.6-4.2c1.4-1.1 3.4-1.1 4.8 0L69 79V29c0-.6-.4-1-1-1zM51 55.2c1.7 0 3 1.3 3 3s-1.3 3-3 3H39c-1.7 0-3-1.3-3-3s1.3-3 3-3h12zm6-13c1.7 0 3 1.3 3 3s-1.3 3-3 3H39c-1.7 0-3-1.3-3-3s1.3-3 3-3h18zM77 14H19c-2.8 0-5 2.2-5 5v14c0 2.8 2.2 5 5 5h2v-9c0-3.9 3.1-7 7-7h40c3.9 0 7 3.1 7 7v9h2c2.7 0 4.9-2.1 5-4.8V19c0-2.8-2.2-5-5-5z"/>',
  'GetTicketsOutlinedIcon',
);
`},97931:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M36 55.5c-1.4 1.5-3.5 3.2-6 5-1.4.9-3.2.6-4.2-.8s-.6-3.2.8-4.2c2.2-1.6 3.9-2.9 4.9-4-2.1-.4-4-1.1-5.4-1.9-5.4-3.3-5.3-10.5-.4-13.5 3.2-2 6.8-1.4 10.4 1.4V19H19c-2.8 0-5 2.2-5 5v48c0 2.8 2.2 5 5 5h17V55.5zm6-1.2V77h35c2.8 0 5-2.2 5-5V24c0-2.8-2.2-5-5-5H42v17.6c3.7-2.2 7.8-1.7 10.7 1.2l.2.2.1.2c2.2 3.1 2.1 6.5-.3 9.1-1.3 1.5-3.3 2.6-5.8 3.4 1.9 1.4 4.3 2.7 7.1 3.8 1.5.6 2.3 2.4 1.7 3.9-.6 1.5-2.4 2.3-3.9 1.7-3.9-1.7-7.2-3.6-9.8-5.8zm0-9.4c.1.2.3.5.4.7.3-.1.7-.1 1-.2 2.4-.6 4.2-1.4 4.9-2.2.4-.4.4-.6 0-1.3-1.6-1.4-3.9-.6-6.3 2.7v.3zM19 13h58c6.1 0 11 4.9 11 11v48c0 6.1-4.9 11-11 11H19c-6.1 0-11-4.9-11-11V24c0-6.1 4.9-11 11-11zm10.2 31.5c1.2.7 3.1 1.2 5.2 1.4.2-.3.3-.7.5-1-2.7-3.6-4.9-4.5-6.1-3.7-1.1.7-1.1 2.4.4 3.3z"/>',
  'GiftCardOutlinedIcon',
);
`},2168:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M80 49.3v27c0 6.1-4.9 11-11 11H52v-38h28zm-34 38H29c-6.1 0-11-4.9-11-11v-27h28v38zm6.4-72.5c2.6-4.5 8.4-6.1 13-3.5s6.1 8.4 3.5 13l-1.8 3.1H81c3.8 0 6.9 3 7 6.8v4.2c0 3.9-3.1 7-7 7H17c-3.9 0-7-3.1-7-7v-4c0-3.9 3.1-7 7-7h13.3l-1.8-3.1c-2.6-4.5-1.1-10.4 3.5-13s10.4-1.1 13 3.5l3.7 6.4 3.7-6.4zM35 16.5c-1.7 1-2.2 3.1-1.3 4.8l3.5 6.1h7.9l.1-.2-5.4-9.4c-1-1.7-3.1-2.3-4.8-1.3zm27.4 0c-1.7-1-3.8-.4-4.8 1.3l-5.4 9.4.1.2h7.9l3.5-6.1c.9-1.6.4-3.7-1.1-4.7l-.2-.1z"/>',
  'GiftFilledIcon',
);
`},10507:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M52.4 14.8c2.6-4.5 8.4-6.1 13-3.5s6.1 8.4 3.5 13l-1.8 3.1H81c3.8 0 6.9 3 7 6.8v8.2c0 3.9-3.1 7-7 7h-1v27c0 6.1-4.9 11-11 11H29c-6.1 0-11-4.9-11-11v-27h-1c-3.8 0-6.9-3-7-6.8v-8.2c0-3.9 3.1-7 7-7h13.3l-1.8-3.1c-2.6-4.5-1.1-10.4 3.5-13s10.4-1.1 13 3.5l3.7 6.4 3.7-6.4zM74 49.3H24v27c0 2.8 2.2 5 5 5h40c2.8 0 5-2.2 5-5v-27zm7-16H17c-.6 0-1 .4-1 1v8c0 .6.4 1 1 1h64c.6 0 1-.4 1-1v-8c0-.5-.4-1-1-1zM35 16.5c-1.7 1-2.2 3.1-1.3 4.8l3.5 6.1h7.9l.1-.2-5.4-9.4c-1-1.7-3.1-2.3-4.8-1.3zm27.4 0c-1.7-1-3.8-.4-4.8 1.3l-5.4 9.4.1.2h7.9l3.5-6.1c.9-1.6.4-3.7-1.1-4.7l-.2-.1z"/>',
  'GiftOutlinedIcon',
);
`},94161:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m66.2 16.2 7 3c.7.3 1.2.8 1.5 1.5l15 31c0 .1.1.1.1.2.5.9.7 2 .7 3.1v.8l-2.1 18c-.4 3.5-3.4 6.2-7 6.2H58.6c-3.6 0-6.5-2.7-7-6.2l-.7-5.8H45l-.7 5.8C44 77.3 41 80 37.4 80H14.6c-3.6 0-6.5-2.7-7-6.2l-2.1-18c-.2-1.4.1-2.7.7-3.9v-.1l.1-.2 15-31c.3-.6.7-1.1 1.3-1.4l.2-.1 7-3c1.5-.7 3.3.1 3.9 1.6.6 1.5 0 3.2-1.4 3.9l-.2.1-6 2.6L14.8 48h24.8c3.9 0 7 3.1 7 7v.8l-.8 6.2h4.5l-.7-6.2c-.4-3.8 2.3-7.3 6.2-7.8h25.6L69.8 24.3l-6-2.6c-1.5-.7-2.2-2.4-1.6-3.9.7-1.5 2.5-2.2 4-1.6zM39.5 54H12.4c-.5.1-.9.6-.9 1.1l2.1 18c.1.5.5.9 1 .9h22.9c.5 0 .9-.4 1-.9l2.1-18V55c-.1-.6-.5-1-1.1-1zm44 0H56.4c-.5.1-.9.6-.9 1.1l2.1 18c.1.5.5.9 1 .9h22.9c.5 0 .9-.4 1-.9l2.1-18V55c-.1-.6-.5-1-1.1-1z"/>',
  'GlassesOutlinedIcon',
);
`},51157:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c6.8 0 13.1.8 18.8 2.1 2 .5 3.8 1 5.3 1.5.9.3 1.5.5 1.9.7 4 1.4 7 5.8 7 10.2v36.1c0 4.1-2.4 9-5.5 11.4L54.1 86c-3.5 2.6-8.8 2.6-12.3 0L20.5 69.8c-3.1-2.4-5.5-7.3-5.5-11.4v-36c0-4.4 3-8.8 7-10.2.4-.2 1-.4 1.9-.7 1.5-.5 3.3-1 5.3-1.5 5.7-1.2 12-2 18.8-2zm12.9 23.9L43 49.8l-7.9-7.9c-1.2-1.2-3.1-1.2-4.2 0s-1.2 3.1 0 4.2l10 10c1.2 1.2 3.1 1.2 4.2 0l20-20c1.2-1.2 1.2-3.1 0-4.2-1.2-1.2-3.1-1.2-4.2 0z"/>',
  'GppGoodFilledIcon',
);
`},28923:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c6.8 0 13.1.8 18.8 2.1 2 .5 3.8 1 5.3 1.5.9.3 1.5.5 1.9.7 4 1.4 7 5.8 7 10.2v36.1c0 4.1-2.4 9-5.5 11.4L54.1 86c-3.5 2.6-8.8 2.6-12.3 0L20.5 69.8c-3.1-2.4-5.5-7.3-5.5-11.4v-36c0-4.4 3-8.8 7-10.2.4-.2 1-.4 1.9-.7 1.5-.5 3.3-1 5.3-1.5 5.7-1.2 12-2 18.8-2zm0 6c-6.3 0-12.2.7-17.4 1.9-1.8.4-3.4.9-4.8 1.3-.5.2-.9.3-1.2.4-.2.1-.3.1-.4.1-.1 0-.2.1-.2.1-1.5.5-3 2.6-3 4.5v36.1c0 2.2 1.5 5.3 3.1 6.6l21.3 16.2c1.3 1 3.7 1 5 0L71.9 65c1.6-1.2 3.1-4.4 3.1-6.6v-36c0-1.9-1.5-4-3-4.5l-.2-.1s-.2-.1-.4-.1c-.3-.1-.8-.3-1.2-.4-1.4-.4-3-.9-4.8-1.3-5.2-1.3-11.1-2-17.4-2zm12.9 17.9c1.2-1.2 3.1-1.2 4.2 0 1.2 1.2 1.2 3.1 0 4.2l-20 20c-1.2 1.2-3.1 1.2-4.2 0l-10-10c-1.2-1.2-1.2-3.1 0-4.2s3.1-1.2 4.2 0l7.9 7.9 17.9-17.9z"/>',
  'GppGoodOutlinedIcon',
);
`},76787:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M36 13H22c-5 0-9 4-9 9v14c0 5 4 9 9 9h14c5 0 9-4 9-9V22c0-5-4-9-9-9zm-14 6h14c1.7 0 3 1.3 3 3v14c0 1.7-1.3 3-3 3H22c-1.7 0-3-1.3-3-3V22c0-1.7 1.3-3 3-3zm14 32H22c-5 0-9 4-9 9v14c0 5 4 9 9 9h14c5 0 9-4 9-9V60c0-5-4-9-9-9zm-14 6h14c1.7 0 3 1.3 3 3v14c0 1.7-1.3 3-3 3H22c-1.7 0-3-1.3-3-3V60c0-1.7 1.3-3 3-3zm52-44H60c-5 0-9 4-9 9v14c0 5 4 9 9 9h14c5 0 9-4 9-9V22c0-5-4-9-9-9zm-14 6h14c1.7 0 3 1.3 3 3v14c0 1.7-1.3 3-3 3H60c-1.7 0-3-1.3-3-3V22c0-1.7 1.3-3 3-3zm14 32H60c-5 0-9 4-9 9v14c0 5 4 9 9 9h14c5 0 9-4 9-9V60c0-5-4-9-9-9zm-14 6h14c1.7 0 3 1.3 3 3v14c0 1.7-1.3 3-3 3H60c-1.7 0-3-1.3-3-3V60c0-1.7 1.3-3 3-3z"/>',
  'GridViewOutlinedIcon',
);
`},22689:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M32.4 36h32c1.2 0 2-.8 2-2s-.8-2-2-2h-32c-1.2 0-2 .8-2 2s.8 2 2 2zm32 10h-32c-1.2 0-2 .8-2 2s.8 2 2 2h32c1.2 0 2-.8 2-2s-.8-2-2-2zm0 14h-32c-1.2 0-2 .8-2 2s.8 2 2 2h32c1.2 0 2-.8 2-2s-.8-2-2-2z"/>',
  'GripperBarHorizontalIcon',
);
`},84659:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M34.4 30c1.2 0 2 .8 2 2v32c0 1.2-.8 2-2 2s-2-.8-2-2V32c0-1.2.8-2 2-2zm28 0c1.2 0 2 .8 2 2v32c0 1.2-.8 2-2 2s-2-.8-2-2V32c0-1.2.8-2 2-2zm-14 0c1.2 0 2 .8 2 2v32c0 1.2-.8 2-2 2s-2-.8-2-2V32c0-1.2.8-2 2-2z"/>',
  'GripperBarVerticalIcon',
);
`},76148:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M61.1 20.3c.4-1.6 2-2.6 3.6-2.3 1.6.4 2.6 2 2.3 3.6L64 35h11c1.6 0 2.9 1.2 3 2.8v.2c0 1.7-1.3 3-3 3H62.6l-3.1 14H75c1.6 0 2.9 1.2 3 2.8v.2c0 1.7-1.3 3-3 3H58.2l-3.3 14.7c-.3 1.6-1.8 2.6-3.4 2.3h-.2c-1.6-.4-2.6-2-2.3-3.6L52 61H38.2l-3.3 14.7c-.3 1.6-1.8 2.6-3.4 2.3h-.2c-1.6-.4-2.6-2-2.3-3.6L32 61H21c-1.6 0-2.9-1.2-3-2.8V58c0-1.7 1.3-3 3-3h12.4l3.1-14H21c-1.6 0-2.9-1.2-3-2.8V38c0-1.7 1.3-3 3-3h16.8l3.3-14.7c.3-1.6 1.8-2.6 3.4-2.3h.2c1.6.4 2.6 2 2.3 3.6L44 35h13.9l3.2-14.7zM56.5 41H42.6l-3.1 14h13.9l3.1-14z"/>',
  'HashOutlinedIcon',
);
`},38895:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 17.4C53.2 13 57 11 62.6 11c11.8 0 19.9 7.2 23.3 19 .5 1.6-.5 3.3-2.1 3.7-1.6.5-3.3-.5-3.7-2.1C77.5 22.2 71.5 17 62.6 17c-3.9 0-6.6 1.4-11 5.2-.2.2-1.4 1.2-1.7 1.4-1.1 1-2.8 1-3.9 0-.3-.3-1.5-1.3-1.7-1.4-4.4-3.7-7.1-5.2-11-5.2C21.6 17 14 26.5 14 40.1c0 10.4 10.6 23.3 32.2 38.3 1 .7 2.4.7 3.5 0 4.4-3.1 7.4-5.3 8.8-6.4 1.3-1 3.2-.8 4.2.5s.8 3.2-.5 4.2c-1.5 1.2-4.5 3.4-9.1 6.6-3.1 2.2-7.3 2.2-10.4 0C19.7 67.4 8 53.1 8 40.1 8 23.4 17.9 11 33.4 11c5.6 0 9.4 2 14.6 6.4zM77 52h8c1.7 0 3 1.3 3 3s-1.3 3-3 3h-8v8c0 1.7-1.3 3-3 3s-3-1.3-3-3v-8h-8c-1.7 0-3-1.3-3-3s1.3-3 3-3h8v-8c0-1.7 1.3-3 3-3s3 1.3 3 3v8z"/>',
  'HeartAddOutlinedIcon',
);
`},87747:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M46.469 7.426C52.544 2.27 56.948 0 63.436 0c13.748 0 23.167 8.36 27.047 22.1a3.485 3.485 0 1 1-6.708 1.896C80.69 13.071 73.82 6.973 63.436 6.973c-4.522 0-7.663 1.662-12.751 6.02-.236.202-1.569 1.352-1.955 1.682a3.484 3.484 0 0 1-4.522 0c-.386-.33-1.719-1.48-1.955-1.682-5.088-4.358-8.23-6.02-12.751-6.02-13.734 0-22.532 11.008-22.532 26.886 0 12.09 12.337 27.116 37.419 44.54a3.54 3.54 0 0 0 4.052-.018c5.168-3.654 8.604-6.148 10.269-7.45a3.484 3.484 0 0 1 4.892.6 3.487 3.487 0 0 1-.6 4.895c-1.781 1.392-5.28 3.931-10.537 7.65a10.509 10.509 0 0 1-12.052.05C13.607 65.506 0 48.93 0 33.859 0 14.429 11.532 0 29.502 0c6.488 0 10.892 2.271 16.967 7.426Zm33.416 39.157h9.538A3.58 3.58 0 0 1 93 50.167a3.58 3.58 0 0 1-3.577 3.583h-9.538v9.556a3.58 3.58 0 0 1-3.577 3.583 3.58 3.58 0 0 1-3.577-3.583V53.75h-9.539a3.58 3.58 0 0 1-3.577-3.583 3.58 3.58 0 0 1 3.577-3.584h9.539v-9.555a3.58 3.58 0 0 1 3.577-3.584 3.58 3.58 0 0 1 3.577 3.584v9.555Z"/>',
  'HeartAddOutlinedBoldIcon',
);
`},23522:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M38.8 53c-1.1 1.2-1 3.1.2 4.2s3.1 1 4.2-.2l9.9-10.7c1.6-1.8 1.8-4.5.3-6.4-2.2-2.8-4.1-5.6-5.8-8.4-1.6-2.7.1-6.9 3.5-10.3 1-1 1.6-1.6 2.4-2.2 2.5-1.9 5.3-2.9 9.1-2.9C74.4 16 82 25.6 82 39.4 82 49.9 71.4 63 49.7 78.2c-1 .7-2.4.7-3.4 0C24.6 63 14 49.9 14 39.4 14 25.6 21.6 16 33.4 16c1.3 0 2.5.2 3.6.6a3.037 3.037 0 0 0 1.8-5.8c-1.7-.6-3.6-.8-5.5-.8C17.9 10 8 22.5 8 39.4c0 13.1 11.7 27.5 34.8 43.7 3.1 2.2 7.2 2.2 10.3 0C76.3 66.9 88 52.5 88 39.4 88 22.5 78.1 10 62.6 10c-5.1 0-9.2 1.5-12.7 4.2-1.1.8-1.8 1.5-3 2.7-5.2 5.2-7.9 11.9-4.5 17.7 1.7 2.8 3.5 5.5 5.6 8.3L38.8 53z"/>',
  'HeartBrokenIcon',
);
`},68550:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M62.6 11C78.1 11 88 23.4 88 40.1c0 13-11.7 27.2-34.8 43.3-3.1 2.2-7.2 2.2-10.3 0C19.7 67.3 8 53.1 8 40.1 8 23.4 17.9 11 33.4 11c5.6 0 9.4 2 14.6 6.4C53.2 13 57 11 62.6 11z"/>',
  'HeartFilledIcon',
);
`},33029:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M33.4 11c5.6 0 9.4 2 14.6 6.4C53.2 13 57 11 62.6 11c11.8 0 19.9 7.2 23.3 19 .5 1.6-.5 3.3-2.1 3.7-1.6.5-3.3-.5-3.7-2.1C77.5 22.2 71.6 17 62.6 17c-3.9 0-6.6 1.4-11 5.2-.2.2-1.4 1.2-1.7 1.4-1.1 1-2.8 1-3.9 0-.3-.3-1.5-1.3-1.7-1.4-4.4-3.7-7.1-5.2-11-5.2C21.6 17 14 26.5 14 40.1c0 10.4 10.6 23.3 32.2 38.3 1 .7 2.4.7 3.5 0 4.4-3.1 7.4-5.3 8.8-6.4 1.3-1 3.2-.8 4.2.5s.8 3.2-.5 4.2c-1.5 1.2-4.5 3.4-9.1 6.6-3.1 2.2-7.3 2.2-10.4 0C19.7 67.4 8 53.1 8 40.1 8 23.4 17.9 11 33.4 11zm36.4 52.1c-.8 0-1.5-.3-2.1-.8L58.9 54l-.1-.1c-1.1-1.1-1-2.9.1-4l.1-.1c1.2-1.1 3-1.1 4.1 0l6.7 6.3 13.1-12.4c1.2-1.1 3-1.1 4.1 0l.1.1c1.1 1.1 1.2 2.8.1 4l-.1.1-15.2 14.4c-.6.5-1.4.8-2.1.8z"/>',
  'HeartMarkedOutlinedIcon',
);
`},52735:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M62.6 11C78.1 11 88 23.4 88 40.1c0 13-11.7 27.2-34.8 43.3-3.1 2.2-7.2 2.2-10.3 0C19.7 67.3 8 53.1 8 40.1 8 23.4 17.9 11 33.4 11c5.6 0 9.4 2 14.6 6.4C53.2 13 57 11 62.6 11zm0 5.9c-3.9 0-6.6 1.4-11 5.2-.2.2-1.4 1.2-1.7 1.4-1.1 1-2.8 1-3.9 0-.3-.3-1.5-1.3-1.7-1.4-4.4-3.7-7.1-5.2-11-5.2C21.6 16.9 14 26.4 14 40c0 10.4 10.6 23.3 32.3 38.3 1 .7 2.4.7 3.4 0C71.4 63.3 82 50.4 82 40c0-13.6-7.6-23.1-19.4-23.1z"/>',
  'HeartOutlinedIcon',
);
`},69929:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm0 55c-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3-1.3-3-3-3zm-.2-35c-4.5 0-8.7 2.3-11.1 5.9-.6 1-1.1 2-1.5 3.1-.5 1.6.4 3.3 1.9 3.8 1.6.5 3.3-.4 3.8-1.9.2-.6.5-1.1.8-1.7 1.3-2 3.6-3.2 6.1-3.2 4 0 7.2 3.1 7.2 7s-3.2 7-7.2 7c-1.7 0-3 1.3-3 3v6c0 1.7 1.3 3 3 3s3-1.3 3-3v-3.3C56.6 52.3 61 47.2 61 41c0-7.2-5.9-13-13.2-13z"/>',
  'HelpCircleFilledIcon',
);
`},36240:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm0 6c-18.8 0-34 15.2-34 34s15.2 34 34 34 34-15.2 34-34-15.2-34-34-34zm13 27c0 6.2-4.4 11.3-10.2 12.7V57c0 1.7-1.3 3-3 3s-3-1.3-3-3v-6c0-1.7 1.3-3 3-3 4 0 7.2-3.1 7.2-7s-3.2-7-7.2-7c-2.5 0-4.8 1.2-6.1 3.2-.3.5-.6 1.1-.8 1.7-.5 1.6-2.2 2.4-3.8 1.9-1.6-.5-2.4-2.2-1.9-3.8.4-1.1.9-2.1 1.5-3.1 2.4-3.7 6.6-5.9 11.1-5.9C55.1 28 61 33.8 61 41zM48 69c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3z"/>',
  'HelpCircleOutlinedIcon',
);
`},88379:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m77.1 44.4 4.9 2.7C81.5 28.7 66.5 14 48 14c-18.8 0-34 15.2-34 34s15.2 34 34 34c11.5 0 22-5.7 28.3-15.1.9-1.4 2.8-1.7 4.2-.8 1.4.9 1.7 2.8.8 4.2C73.9 81.2 61.5 88 48 88 25.9 88 8 70.1 8 48S25.9 8 48 8s40 17.9 40 40c0 1-.1 2.5-.2 4.4-.2 2.2-2.6 3.4-4.5 2.4l-9.1-5.1c-1.4-.8-2-2.6-1.1-4.1.7-1.5 2.6-2.1 4-1.2zM30.9 60.9 45 46.8V30c0-1.7 1.3-3 3-3s3 1.3 3 3v18c0 .8-.3 1.6-.9 2.1l-15 15c-1.2 1.2-3.1 1.2-4.2 0-1.2-1.2-1.2-3 0-4.2z"/>',
  'HistoryOutlinedIcon',
);
`},80747:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m56.7 10.4 28.7 24.2.5.4c3.5 3.3 3.9 8.7 1 12.4-.3.4-.7.8-1.2 1.1l-1 .6c-2.1 1.5-3.4 3.9-3.4 6.6v14.8c0 7.8-5.3 13.8-12.7 13.8H29.5c-7.6 0-14.5-6.2-14.5-13.8V54c0-2-1.2-3.8-3-4.6-1.1-.5-1.9-1-2.6-1.9-3-3.8-2.5-9.2.9-12.4l29-24.7c5-4 12.4-4 17.4 0zm-12.6 5.9L15.6 40.7c-.5.4-.7 1.2-.5 1.8 4.5 2 7.5 6.6 7.5 11.6v16.6c0 3.1 3.3 6.1 6.9 6.1h38.9c3.1 0 5.1-2.3 5.1-6.1V55.9c0-5.2 2.5-10 6.7-12.9l.7-.5.1-.3c.1-.6-.1-1.2-.5-1.6L51.9 16.4c-2.2-1.8-5.7-1.8-7.8-.1zm4 28c3 0 6.7 2.2 11.9 6.6 3 2.5 4.7 6.2 4.7 10.1v3.7c0 1.4-.7 2.6-1.9 3.3-1.2.7-2.6.7-3.8 0-1.2-.7-1.9-1.9-1.9-3.3V61c0-1.6-.7-3.2-2-4.2-2.1-1.8-3.9-3.1-5.3-3.9-.4-.2-.8-.5-1.3-.7l-.2-.2h-.2l-.3.1-.7.4-.7.4c-1.4.8-3.2 2.2-5.4 4-1.3 1-2 2.6-2 4.2v3.7c0 2.1-1.7 3.8-3.8 3.8s-3.8-1.7-3.8-3.8V61c0-3.9 1.7-7.6 4.8-10.1 5.4-4.4 9-6.6 11.9-6.6z" style="fill:#3c3f44"/>',
  'HomeIcon',
);
`},84168:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m52.1 11.1 29.3 21.1c2.9 2.1 4.6 5.4 4.6 8.9V75c0 6.1-4.9 11-11 11H60V70c0-6.6-5.4-12-12-12s-12 5.4-12 12v16H21c-6.1 0-11-4.9-11-11V41.1c0-3.5 1.7-6.9 4.6-8.9l29.3-21.1c2.5-1.8 5.7-1.8 8.2 0z"/>',
  'HomeFilledIcon',
);
`},86145:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M14.6 32.1 43.9 11c2.4-1.8 5.7-1.8 8.2 0l29.3 21.1c2.9 2.1 4.6 5.4 4.6 8.9v34c0 6.1-4.9 11-11 11H21c-6.1 0-11-4.9-11-11V41.1c0-3.6 1.7-6.9 4.6-9zm3.5 4.9c-1.3.9-2.1 2.5-2.1 4.1V75c0 2.8 2.2 5 5 5h54c2.8 0 5-2.2 5-5V41.1c0-1.6-.8-3.1-2.1-4.1L48.6 15.9c-.3-.3-.8-.3-1.2 0L18.1 37z"/>',
  'HomeOutlinedIcon',
);
`},16727:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M71 7c3.9 0 7 3.1 7 7v7.1c0 6-2.2 11.7-6.1 16.2L62.7 48l9.5 11c3.6 4.3 5.7 9.7 5.8 15.4V82c0 3.9-3.1 7-7 7H25c-3.9 0-7-3.1-7-7v-7.3c0-6 2.2-11.8 6.1-16.3L33.2 48l-9.1-10.4c-3.8-4.4-6-10-6.1-15.8V14c0-3.9 3.1-7 7-7h46zm0 6H25c-.6 0-1 .4-1 1v7.3c0 4.6 1.7 8.9 4.7 12.4L38 44.3c1.9 2.2 1.9 5.4 0 7.5l-9.3 10.6c-3 3.4-4.6 7.8-4.7 12.4V82c0 .6.4 1 1 1h46c.6 0 1-.4 1-1v-7.1c0-4.5-1.7-8.9-4.7-12.3L58 51.7c-1.9-2.2-1.9-5.4 0-7.5L67.6 33c2.8-3.4 4.4-7.6 4.4-12v-7c0-.6-.4-1-1-1zM60 72c1.7 0 3 1.3 3 3s-1.3 3-3 3H36c-1.7 0-3-1.3-3-3s1.3-3 3-3h24z"/>',
  'HourglassOutlinedIcon',
);
`},67835:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M66 10a12 12 0 0 1 11.5 8.6L88 54v20c0 6.6-5.4 12-12 12H20c-6.6 0-12-5.4-12-12V54l10.5-35.4C20 13.5 24.6 10 30 10h36zm0 6H30c-2.6 0-4.9 1.6-5.7 4.1l-.1.2L14.3 54h11.5c1.3 0 2.5.9 2.9 2.2l2 6.9c.5 1.6 1.9 2.8 3.6 2.9h27.2c1.7 0 3.2-1.1 3.8-2.7l.1-.2 2-6.9c.4-1.3 1.5-2.2 2.9-2.2h11.5l-10-33.7c-.7-2.5-3-4.2-5.5-4.3H66z"/>',
  'InboxFilledIcon',
);
`},18931:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M70.28 80H9.37C5.922 80 0 73.934 0 70.393v-35.19c0-3.53 2.79-6.4 6.244-6.4h6.243c3.45 0 6.244 2.856 6.244 6.4V56.68a4.117 4.117 0 0 0 4.115 4.121h43.308a4.117 4.117 0 0 0 4.115-4.12v-21.48c0-3.529 2.79-6.4 6.244-6.4h6.243c3.45 0 6.244 2.857 6.244 6.4V70.41C89.023 73.94 83.103 80 79.65 80h-9.37Zm-6.246-47.998V52.11a2.288 2.288 0 0 1-2.284 2.29H27.268a2.288 2.288 0 0 1-2.286-2.29V32c0-5.303-4.195-9.605-9.368-9.605-3.131 0-3.131-1.76-3.131-1.76V9.605C12.487 4.304 16.682 0 21.862 0h45.292c5.18 0 9.37 4.304 9.37 9.605v11.033s0 1.76-3.117 1.76c-5.176.002-9.37 4.306-9.37 9.607l-.003-.003Z"/>',
  'InboxFilledBoldIcon',
);
`},27671:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M25.1 15.5c3-5.2 9.7-7 14.9-4.1l31.3 14.7H77c6.1 0 11 4.9 11 11V75c0 6.1-4.9 11-11 11H19c-6.1 0-11-4.9-11-11V37.1c0-6 4.9-10.9 10.9-11l6.2-10.6zM77 32.1H19c-2.8 0-5 2.2-5 5V75c0 2.8 2.2 5 5 5h58c2.8 0 5-2.2 5-5V37.1c0-2.8-2.2-5-5-5zM55.3 44.8c.7-1.5 2.5-2.2 4-1.5 1.5.7 2.2 2.5 1.5 4l-10 22c-1.1 2.3-4.4 2.3-5.5 0l-10-22c-.7-1.5 0-3.3 1.5-4 1.5-.7 3.3 0 4 1.5l7.3 16 7.2-16zM37.1 16.6c-2.4-1.4-5.4-.6-6.8 1.8L25.9 26h31.4l-19.9-9.3s-.1 0-.1-.1h-.2z"/>',
  'LightVipOutlinedIcon',
);
`},42720:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M55.8 39.8c6.9 6.9 7 18.1.3 25.2l-.3.3-15.6 15.5c-7 7-18.4 7-25.5 0-7-7-7-18.4 0-25.5l7.4-7.4c1.2-1.2 3.1-1.2 4.2 0 1.2 1.2 1.2 3.1 0 4.2L19 59.6c-4.7 4.7-4.7 12.3 0 17 4.6 4.6 12 4.7 16.7.2l.2-.2L51.6 61c4.7-4.7 4.7-12.3 0-17-1.2-1.2-1.2-3.1 0-4.2 1.1-1.2 3-1.2 4.2 0zm25-25c6.9 6.9 7 18.1.3 25.2l-.6.6-7.6 7.6c-1.2 1.2-3.1 1.2-4.2 0-1.2-1.2-1.2-3.1 0-4.2l7.9-7.9c4.7-4.7 4.7-12.3 0-17-4.6-4.6-12-4.7-16.7-.2l-.3.1L44 34.6c-4.7 4.7-4.7 12.3 0 17 1.2 1.2 1.2 3.1 0 4.2-1.2 1.2-3.1 1.2-4.2 0-6.9-6.9-7-18.1-.3-25.2l.3-.3 15.6-15.6c7-6.9 18.4-6.9 25.4.1z"/>',
  'LinkOutlinedIcon',
);
`},65516:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M20 66c3.3 0 6 2.7 6 6v4c0 3.3-2.7 6-6 6h-4c-3.3 0-6-2.7-6-6v-4c0-3.3 2.7-6 6-6h4zm63 5c1.7 0 3 1.3 3 3s-1.3 3-3 3H37c-1.7 0-3-1.3-3-3s1.3-3 3-3h46zm-63 1h-4v4h4v-4zm0-32c3.3 0 6 2.7 6 6v4c0 3.3-2.7 6-6 6h-4c-3.3 0-6-2.7-6-6v-4c0-3.3 2.7-6 6-6h4zm63 5c1.7 0 3 1.3 3 3s-1.3 3-3 3H37c-1.7 0-3-1.3-3-3s1.3-3 3-3h46zm-63 1h-4v4h4v-4zm0-32c3.3 0 6 2.7 6 6v4c0 3.3-2.7 6-6 6h-4c-3.3 0-6-2.7-6-6v-4c0-3.3 2.7-6 6-6h4zm63 5c1.7 0 3 1.3 3 3s-1.3 3-3 3H37c-1.7 0-3-1.3-3-3s1.3-3 3-3h46zm-63 1h-4v4h4v-4z"/>',
  'ListOutlinedIcon',
);
`},48228:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 0c26.5 0 48 21.5 48 48 0 2.2-.1 4.4-.4 6.6-.3 2-2.1 3.4-4 3.1-2-.3-3.4-2.1-3.1-4 .2-1.8.4-3.7.4-5.6C88.8 25.5 70.5 7.2 48 7.2S7.2 25.5 7.2 48 25.5 88.8 48 88.8c1.9 0 3.7-.1 5.6-.4 2-.3 3.8 1.1 4 3.1.3 2-1.1 3.8-3.1 4-2.1.3-4.3.5-6.5.5C21.5 96 0 74.5 0 48S21.5 0 48 0z"/>',
  'LoadingThreeQuartersOutlinedIcon',
);
`},83013:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 91C42.6 91 9 65.1 9 43.7S26.5 5 48 5s39 17.3 39 38.7S53.4 91 48 91zm0-35c6.6 0 12-5.4 12-12s-5.4-12-12-12-12 5.4-12 12 5.4 12 12 12z"/>',
  'LocationFilledIcon',
);
`},37942:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8C28.7 8 13 23.7 13 43c0 13 11.2 27.7 33.2 44.4 1.1.8 2.6.8 3.6 0l1.3-1 1.3-1C72.7 69.5 83 55.5 83 43 83 23.7 67.3 8 48 8zm0 6c16 0 29 13 29 29v.3c-.2 10.1-9.6 22.7-28.4 37.5l-.6.4C28.6 66.1 19 53.3 19 43c0-16 13-29 29-29zm0 15c7.7 0 14 6.3 14 14s-6.3 14-14 14-14-6.3-14-14 6.3-14 14-14zm0 6c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8z"/>',
  'LocationOutlinedIcon',
);
`},96724:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M35.7 52.9C37.4 47.7 42.3 44 48 44s10.6 3.7 12.3 8.9c5.8-1.1 11.4-2.9 16.7-5.5V19c0-2.8-2.2-5-5-5H24c-2.8 0-5 2.2-5 5v28.4c5.3 2.6 10.9 4.4 16.7 5.5zm25.2 6C60 65.2 54.5 70 48 70s-12-4.8-12.9-11.1c-5.6-1-11-2.6-16.1-4.9v23c0 2.8 2.2 5 5 5h48c2.8 0 5-2.2 5-5V54c-5.2 2.2-10.6 3.9-16.1 4.9zM24 8h48c6.1 0 11 4.9 11 11v58c0 6.1-4.9 11-11 11H24c-6.1 0-11-4.9-11-11V19c0-6.1 4.9-11 11-11zm24 56c3.9 0 7-3.1 7-7s-3.1-7-7-7-7 3.1-7 7 3.1 7 7 7z"/>',
  'LuckyMoneyOutlinedIcon',
);
`},5618:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M36.457 80.34c-8.958.388-13.1 3.513-11.808 5.784 1.286 2.271 10.426 7.978 25.783 9.5 15.357 1.524 30.557.828 36.352.828 5.795 0 12.64-.561 9.097-2.625-3.537-2.068-14.095-7.385-27.575-10.435-13.474-3.053-22.89-3.439-31.85-3.053ZM.9 51.763c.634 2.75 4.818 9.76 16.879 15.09 9.567 4.245 20.509 7.278 32.145 8.91 8.644 1.25 16.811 2.947 14.113-.514-2.704-3.463-11.874-12.063-25.1-18.101-13.232-6.035-20.205-6.746-26.09-7.592-5.886-.85-12.58-.547-11.953 2.207h.006Zm4.063-28.461c-4.86 0-4.533 3.06-3.23 5.685 1.304 2.624 6.858 10.427 16.45 15.177 6.387 3.164 14.488 5.906 24.31 8.23-2.198-8.498-6.882-15.18-14.066-20.047-10.787-7.292-18.617-9.042-23.464-9.042v-.003ZM26.738.63c-3.316-.206-6.286 1.217-6.634 3.178l-.193 1.357c-.54 4.354.442 8.726 2.885 12.845 3.725 6.235 9.315 11.174 16.752 14.806 1.479-3.321 2.378-6.078 2.704-8.278.495-3.303.495-6.292-2.704-13.834-1.419-3.357-4.504-6.385-9.248-9.092-.97-.553-2.223-.899-3.562-.982Z" fill="#000" fill-rule="nonzero"/>',
  'MaiSuiLeftIcon',
);
`},84373:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M62.788 79.143c9.314.4 13.618 3.638 12.272 5.994-1.34 2.352-10.842 8.264-26.803 9.84-15.96 1.58-31.764.858-37.789.858-6.024 0-13.136-.58-9.46-2.722 3.683-2.136 14.658-7.652 28.669-10.81 14.005-3.16 23.796-3.558 33.11-3.16Zm33.165-28.162c-.634 2.74-4.817 9.727-16.879 15.04-9.566 4.23-20.509 7.253-32.145 8.88-8.638 1.246-16.812 2.936-14.107-.512 2.704-3.453 11.868-12.023 25.1-18.04 13.22-6.016 20.205-6.724 26.084-7.567 5.886-.847 12.58-.545 11.953 2.2h-.006ZM91.896 22.62c4.854 0 4.528 3.05 3.224 5.666-1.304 2.616-6.858 10.393-16.444 15.126-6.399 3.153-14.5 5.887-24.31 8.204 2.192-8.47 6.882-15.13 14.066-19.98 10.775-7.272 18.605-9.016 23.464-9.016ZM70.116.02c3.316-.205 6.286 1.214 6.634 3.168l.2 1.353c.538 4.339-.446 8.697-2.892 12.801-3.725 6.214-9.308 11.137-16.752 14.756-1.473-3.31-2.378-6.057-2.704-8.25-.495-3.292-.495-6.27 2.704-13.787 1.425-3.346 4.504-6.364 9.248-9.062.97-.55 2.223-.895 3.562-.978Z" fill="#000" fill-rule="nonzero"/>',
  'MaiSuiRightIcon',
);
`},27244:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M77 13c5 0 9.3 3.4 10.6 8l.3.4-.2.1c.2.8.3 1.7.3 2.5v48c0 6.1-4.9 11-11 11H19c-6.1 0-11-4.9-11-11V24c0-.9.1-1.7.3-2.5l-.2-.1.3-.4c1.3-4.6 5.6-8 10.6-8h58zm5 13L54.7 47.7c-3.9 3-9.2 3.1-13.2.2l-.3-.2L14 26v46c0 2.7 2.1 4.9 4.8 5H77c2.8 0 5-2.2 5-5V26zm-5-7H19c-1.1 0-2.1.4-3 1l29 23c1.7 1.3 4.1 1.4 5.9.2l.1-.2 29-23c-.9-.6-1.9-1-3-1z"/>',
  'MailOutlinedIcon',
);
`},8567:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M74.5 16.6H64c-1.7 0-3-1.3-3-3s1.3-3 3-3h18c1.7 0 3 1.3 3 3v18c0 1.7-1.3 3-3 3s-3-1.3-3-3v-11l-9.9 9.9C74 36.3 77 43.8 77 52c0 18.2-14.8 33-33 33S11 70.2 11 52s14.8-33 33-33c7.9 0 15.1 2.8 20.8 7.4l9.7-9.8zM44 79c14.9 0 27-12.1 27-27S58.9 25 44 25 17 37.1 17 52s12.1 27 27 27z"/>',
  'MaleOutlinedIcon',
);
`},83514:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<ellipse cx="48" cy="78" rx="25" ry="12" style="opacity:.3;fill-rule:evenodd;clip-rule:evenodd;enable-background:new"/><path d="M48 78c-4.4 0-32-21.4-32-39S30.3 7 48 7s32 14.3 32 32-27.6 39-32 39zm0-29.3c5.4 0 9.8-4.4 9.8-9.8s-4.4-9.8-9.8-9.8-9.8 4.4-9.8 9.8 4.4 9.8 9.8 9.8z"/>',
  'MapFilledIcon',
);
`},70672:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M8 44c0-1.7 1.3-3 3-3s3 1.4 3 3v29.7c0 .6.4 1 1 1 .2 0 .3 0 .5-.1L30 66.7c2.1-1.2 4.7-1.1 6.8.1l23.7 14c.3.2.6.2.9 0l20-10.1c.3-.2.6-.5.6-.9V44c0-1.7 1.3-3 3-3s3 1.4 3 3v25.8c0 2.7-1.5 5.1-3.9 6.3l-20 10.1c-2.1 1.1-4.6 1-6.6-.2L33.8 72c-.3-.2-.7-.2-1 0l-14.5 7.9c-1 .6-2.2.8-3.3.8-3.9 0-7-3.2-7-7.1V44zm63-12.4c0 8.2-6.9 18.1-20.3 30-1.5 1.3-3.8 1.3-5.3 0C31.9 49.7 25 39.9 25 31.6 25 19.1 35.3 9 48 9s23 10.1 23 22.6zm-40 0c0 5.8 5.6 14 17 24.3 11.4-10.3 17-18.6 17-24.3C65 22.5 57.4 15 48 15s-17 7.5-17 16.6zM48 38c-3.3 0-6-2.7-6-6s2.7-6 6-6 6 2.7 6 6-2.7 6-6 6z"/>',
  'MapOutlinedIcon',
);
`},28417:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M77 75H51.3l-8.1 9c-1.1 1.2-3 1.3-4.2.2s-1.3-3-.2-4.2l9-10c.6-.6 1.4-1 2.2-1h27c2.8 0 5-2.2 5-5V22c0-2.8-2.2-5-5-5H19c-2.8 0-5 2.2-5 5v42c0 2.8 2.2 5 5 5h13c1.7 0 3 1.3 3 3s-1.3 3-3 3H19c-6.1 0-11-4.9-11-11V22c0-6.1 4.9-11 11-11h58c6.1 0 11 4.9 11 11v42c0 6.1-4.9 11-11 11zM66 32c1.7 0 3 1.3 3 3s-1.3 3-3 3H30c-1.7 0-3-1.3-3-3s1.3-3 3-3h36zM48 48c1.7 0 3 1.3 3 3s-1.3 3-3 3H30c-1.7 0-3-1.3-3-3s1.3-3 3-3h18z"/>',
  'MessageOutlinedIcon',
);
`},95330:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M51 79.9V85c0 1.7-1.3 3-3 3s-3-1.3-3-3v-5.1C27.6 78.4 14 63.8 14 46v-2c0-1.7 1.3-3 3-3s3 1.3 3 3v2c0 15.5 12.5 28 28 28s28-12.5 28-28v-2c0-1.7 1.3-3 3-3s3 1.3 3 3v2c0 17.8-13.6 32.4-31 33.9zM28 28c0-11 9-20 20-20s20 9 20 20v18c0 11-9 20-20 20s-20-9-20-20V28zm6 0v18c0 7.7 6.3 14 14 14s14-6.3 14-14V28c0-7.7-6.3-14-14-14s-14 6.3-14 14z"/>',
  'MicOutlinedIcon',
);
`},34158:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M75 13c6.1 0 11 4.9 11 11v24c0 1.7-1.3 3-3 3s-3-1.3-3-3V24c0-2.8-2.2-5-5-5H21c-2.8 0-5 2.2-5 5v48c0 2.8 2.2 5 5 5h21c1.7 0 3 1.3 3 3s-1.3 3-3 3H21c-6.1 0-11-4.9-11-11V24c0-6.1 4.9-11 11-11h54zm5 44c3.3 0 6 2.7 6 6v14c0 3.3-2.7 6-6 6H58c-3.3 0-6-2.7-6-6V63c0-3.3 2.7-6 6-6h22zm0 6H58v14h22V63zM32.2 29.8 45 42.6V40c0-1.6 1.2-2.9 2.8-3h.2c1.7 0 3 1.3 3 3v10c0 1.7-1.3 3-3 3H38c-1.7 0-3-1.3-3-3v-.2c.1-1.6 1.4-2.8 3-2.8h2.9l-13-13c-1.2-1.2-1.2-3.1 0-4.2 1.2-1.2 3.1-1.2 4.3 0z"/>',
  'MiniContractOutlinedIcon',
);
`},88468:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M29 42h38c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2H29c-1.1 0-2-.9-2-2v-8c0-1.1.9-2 2-2z"/>',
  'MinusIcon',
);
`},68173:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M70 8c6.1 0 11 4.9 11 11v58c0 6.1-4.9 11-11 11H26c-6.1 0-11-4.9-11-11V19c0-6.1 4.9-11 11-11h44zM56 73H40c-1.7 0-3 1.3-3 3s1.3 3 3 3h16c1.7 0 3-1.3 3-3s-1.3-3-3-3zm14-59H26c-2.8 0-5 2.2-5 5v45h54V19c0-2.8-2.2-5-5-5z"/>',
  'MobileFilledIcon',
);
`},82810:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M24 8h48c6.1 0 11 4.9 11 11v58c0 6.1-4.9 11-11 11H24c-6.1 0-11-4.9-11-11V19c0-6.1 4.9-11 11-11zm0 6c-2.8 0-5 2.2-5 5v58c0 2.8 2.2 5 5 5h48c2.8 0 5-2.2 5-5V19c0-2.8-2.2-5-5-5H24zm16 58c-1.7 0-3-1.3-3-3s1.3-3 3-3h16c1.7 0 3 1.3 3 3s-1.3 3-3 3H40z"/>',
  'MobileOutlinedIcon',
);
`},66049:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M16.7 61.2c2.9 6.9 8 12.6 14.4 16.3V48.3L18 60.5c-.4.4-.8.6-1.3.7zm-1.9-5.9L34.4 37H15.8c-1.2 3.5-1.8 7.2-1.8 11 0 2.5.3 5 .8 7.3zM43.1 37c-.1.2-.3.4-.5.6L36.8 43c.2.4.3.8.3 1.2v7.5c.3.2.6.4.9.7l6.3 6.6h8.5l6.4-6.8v-9l-6.4-6.3c-.2 0-.5.1-.8.1h-8.9zm-6 43.2C40.5 81.4 44.2 82 48 82c3.1 0 6-.4 8.9-1.2L37.1 60v20.2zm25.8-1.6c6.1-3 11.2-7.7 14.6-13.6H50l12.4 13c.2.1.4.3.5.6zM80.2 59c1.2-3.4 1.8-7.1 1.8-11 0-3.4-.5-6.8-1.5-9.9L61 59h19.2zM18.6 31h28.2L33.7 18.1c-.2-.2-.4-.5-.6-.7C27 20.4 22 25.1 18.6 31zm20.6-15.9 20 19.6V15.9C55.7 14.7 51.9 14 48 14c-3 0-6 .4-8.8 1.1zm26 26.8v3.8l12.6-13.5.2-.2c-3-5.6-7.4-10.2-12.8-13.4v23.3zM48 88C25.9 88 8 70.1 8 48S25.9 8 48 8s40 17.9 40 40-17.9 40-40 40z"/>',
  'MomentsOutlinedIcon',
);
`},20890:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M55 10c.8 0 1.6 0 2.4.1C51 16.4 47 25.2 47 35c0 19.3 15.7 35 35 35 1.4 0 2.8-.1 4.2-.2C79.3 79.6 67.9 86 55 86c-21 0-38-17-38-38s17-38 38-38z"/>',
  'MoonOutlinedIcon',
);
`},96717:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M22 40c4.4 0 8 3.6 8 8s-3.6 8-8 8-8-3.6-8-8 3.6-8 8-8zm26 0c4.4 0 8 3.6 8 8s-3.6 8-8 8-8-3.6-8-8 3.6-8 8-8zm26 0c4.4 0 8 3.6 8 8s-3.6 8-8 8-8-3.6-8-8 3.6-8 8-8z"/>',
  'MoreIcon',
);
`},81212:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M28 55c-3.9 0-7-3.1-7-7s3.1-7 7-7 7 3.1 7 7-3.1 7-7 7zm20 0c-3.9 0-7-3.1-7-7s3.1-7 7-7 7 3.1 7 7-3.1 7-7 7zm20 0c-3.9 0-7-3.1-7-7s3.1-7 7-7 7 3.1 7 7-3.1 7-7 7z"/>',
  'MoreOutlinedIcon',
);
`},24101:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path class="st0" d="M48 26.7c2.9 0 5.3-2.4 5.3-5.3S50.9 16 48 16s-5.3 2.4-5.3 5.3 2.4 5.4 5.3 5.4zm0 26.6c2.9 0 5.3-2.4 5.3-5.3s-2.4-5.3-5.3-5.3-5.3 2.4-5.3 5.3 2.4 5.3 5.3 5.3zM48 80c2.9 0 5.3-2.4 5.3-5.3s-2.4-5.3-5.3-5.3-5.3 2.4-5.3 5.3S45.1 80 48 80z"/>',
  'MoreVerticalOutlinedIcon',
);
`},83031:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M34.9 15.4c1.5-.6 3.3.2 3.9 1.7s-.2 3.3-1.8 3.9c-12 4.5-20 16-20 29 0 1.7-1.3 3-3 3s-3-1.3-3-3c0-15.5 9.6-29.2 23.9-34.6zM21.8 76.1c-1.2-1.2-1.2-3.1 0-4.2s3.1-1.2 4.2 0c5.8 5.8 13.6 9.1 22 9.1 8.3 0 16.2-3.3 21.9-9.1 1.2-1.2 3.1-1.2 4.2 0s1.2 3.1 0 4.2C67.3 83 58 87 48 87s-19.3-4-26.2-10.9zM85 50c0 1.7-1.3 3-3 3s-3-1.3-3-3c0-13-8.1-24.5-20-29-1.5-.6-2.3-2.3-1.7-3.9.6-1.5 2.3-2.3 3.9-1.7C75.4 20.8 85 34.5 85 50zM48 22c-3.3 0-6-2.7-6-6s2.7-6 6-6 6 2.7 6 6-2.7 6-6 6zm32 47c-3.3 0-6-2.7-6-6s2.7-6 6-6 6 2.7 6 6-2.7 6-6 6zm-64 0c-3.3 0-6-2.7-6-6s2.7-6 6-6 6 2.7 6 6-2.7 6-6 6z"/>',
  'MovieAppointmentOutlinedIcon',
);
`},92655:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40 0 .9 0 1.8-.1 2.6-.1 1-.2 1.9-.3 2.9v.3c-.2 1.4-.5 2.8-.8 4.1v.3l-.1.5v.1c-.3.9-.5 1.8-.9 2.7 0 .1-.1.2-.1.3-1.9 5.3-5 10.1-8.8 14.1 2.2.3 4.1 1 5.9 2.2 1.4.9 1.7 2.8.8 4.2-.9 1.4-2.8 1.7-4.2.8-2.9-1.9-7.3-1.8-13.5.9-.2.1-.4.2-.5.3-.1 0-.1.1-.2.1-.1.1-.3.1-.4.2h-.1c-.2.1-.3.2-.5.2h-.1c-.2.1-.3.1-.5.2 0 0-.1 0-.1.1-.3.1-.7.3-1 .4-.1 0-.1.1-.2.1s-.2.1-.4.1c-.1 0-.2.1-.2.1-.2.1-.3.1-.5.2h-.1c-.2.1-.3.1-.5.2-.1 0-.1 0-.2.1-.2.1-.3.1-.5.2h-.1c-.2 0-.3.1-.5.1-.1 0-.1 0-.2.1-.1 0-.2.1-.4.1-.1 0-.2.1-.3.1-.1 0-.2.1-.3.1-.1 0-.2 0-.3.1-.2 0-.3.1-.5.1h-.1c-1 .2-2 .4-2.9.6h-.9c-.8.1-1.6.2-2.3.2h-2.9C25.9 88 8 70.1 8 48S25.9 8 48 8zm0 49c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6zm15-15c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6zm-30 0c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6zm15-15c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6z"/>',
  'MovieFilledIcon',
);
`},56980:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M79.2 83c-2.9-1.9-7.3-1.8-13.5.9C60.2 86.6 54.2 88 48 88 25.9 88 8 70.1 8 48S25.9 8 48 8s40 17.9 40 40c0 6.3-1.4 12.3-4.2 17.8-.7 1.5-2.5 2.1-4 1.4-1.5-.7-2.1-2.5-1.4-4C80.8 58.5 82 53.3 82 48c0-18.8-15.2-34-34-34S14 29.2 14 48s15.2 34 34 34c5.3 0 10.5-1.2 15.1-3.5l.1-.1c7.9-3.4 14.5-3.7 19.3-.4 1.4.9 1.7 2.8.8 4.2-.9 1.4-2.7 1.7-4.1.8zM48 39c-3.3 0-6-2.7-6-6s2.7-6 6-6 6 2.7 6 6-2.7 6-6 6zm15 15c-3.3 0-6-2.7-6-6s2.7-6 6-6 6 2.7 6 6-2.7 6-6 6zM48 69c-3.3 0-6-2.7-6-6s2.7-6 6-6 6 2.7 6 6-2.7 6-6 6zM33 54c-3.3 0-6-2.7-6-6s2.7-6 6-6 6 2.7 6 6-2.7 6-6 6z"/>',
  'MovieOutlinedIcon',
);
`},45508:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M9 48.6c-1.1-.3-1.9-1.2-2-2.3s.5-2.2 1.5-2.7L85.2 7.3c1-.5 2.2-.3 3 .5.8.8 1 2 .5 3L52.4 87.5c-.5 1-1.6 1.6-2.7 1.5s-2.1-.9-2.3-2l-7.7-30.7L9 48.6z"/>',
  'NearMeIcon',
);
`},84314:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M78.9 11.4c1.9 0 3.4 1.5 3.4 3.4v66.3c0 1.9-1.5 3.4-3.4 3.4s-3.4-1.5-3.4-3.4v-28L22.9 83.9c-2.1 1.3-4.9.6-6.2-1.4-.5-.7-.7-1.5-.7-2.3V15.8c0-2.4 2-4.3 4.5-4.3.8 0 1.7.2 2.4.6l52.5 30.8v-28c0-1.9 1.6-3.5 3.5-3.5z"/>',
  'NextFilledIcon',
);
`},29671:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M68 16h7c6.1 0 11 4.9 11 11v48c0 6.1-4.9 11-11 11H21c-6.1 0-11-4.9-11-11V27c0-6.1 4.9-11 11-11h7v-3c0-1.7 1.3-3 3-3s3 1.3 3 3v3h28v-3c0-1.7 1.3-3 3-3s3 1.3 3 3v3zm0 6v3c0 1.7-1.3 3-3 3s-3-1.3-3-3v-3H34v3c0 1.7-1.3 3-3 3s-3-1.3-3-3v-3h-7c-2.8 0-5 2.2-5 5v48c0 2.8 2.2 5 5 5h54c2.8 0 5-2.2 5-5V27c0-2.8-2.2-5-5-5h-7z"/>',
  'NoteOutlinedIcon',
);
`},8696:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M512 981.333a412.444 412.444 0 1 1 0-824.889 412.444 412.444 0 0 1 0 824.89zM512 896a327.111 327.111 0 1 0 0-654.222A327.111 327.111 0 0 0 512 896zM98.133 228.238a42.667 42.667 0 0 1-48.924-69.973L235.52 27.819a42.667 42.667 0 0 1 48.924 69.973l-186.31 130.39zm830.578 0L742.286 97.678a42.667 42.667 0 1 1 48.925-69.916l186.425 130.56a42.667 42.667 0 1 1-48.925 69.916zM682.667 526.222a42.667 42.667 0 1 1 0 85.334H469.333V398.222a42.667 42.667 0 0 1 85.334 0v128h128z"/>',
  'NoticeOutlinedIcon',
);
`},11365:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M72 8H24c-6.1 0-11 4.9-11 11v58c0 6.1 4.9 11 11 11h48c6.1 0 11-4.9 11-11V19c0-6.1-4.9-11-11-11zm0 6c2.8 0 5 2.2 5 5v58c0 2.8-2.2 5-5 5H24c-2.8 0-5-2.2-5-5V19c0-2.8 2.2-5 5-5h48zM32 41c-1.7 0-3-1.3-3-3s1.3-3 3-3h32c1.7 0 3 1.3 3 3s-1.3 3-3 3H32zm0 16c-1.7 0-3-1.3-3-3s1.3-3 3-3h20c1.7 0 3 1.3 3 3s-1.3 3-3 3H32z"/>',
  'OrderOutlinedIcon',
);
`},82733:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M63.6 8.4c10.5 0 19.1 8.1 19.5 18.4v39.3c0 10.3-8.2 18.8-18.7 19.2h-32c-10.5 0-19.1-8.1-19.5-18.4V27.6c0-10.3 8.2-18.8 18.7-19.2h1.1c2.1 0 3.8 1.6 3.9 3.6s-1.4 3.8-3.4 4h-1.4c-5.9.3-10.7 5-11 10.9v39.2c0 6.1 4.8 11.2 11 11.5h32c6.2 0 11.3-4.8 11.7-10.9V27.6c0-6.4-5.3-11.5-11.7-11.5-2.2 0-3.9-1.7-3.9-3.9s1.6-3.8 3.7-3.8zm-1.8 45.1c1.4 0 2.7.7 3.4 1.9.7 1.2.7 2.7 0 3.9-.7 1.2-2 1.9-3.4 1.9H34.5c-2.2 0-3.9-1.7-3.9-3.8 0-2.1 1.8-3.8 3.9-3.9h27.3zM34.5 32.4h27.4c2.1 0 3.8 1.6 3.9 3.6.1 2-1.4 3.8-3.5 4.1H34.5c-2.1 0-3.8-1.6-3.9-3.6-.1-2 1.4-3.8 3.4-4.1h27.9-27.4zM52 8.4c2.1 0 3.8 1.6 3.9 3.6s-1.4 3.8-3.4 4h-8.4c-2.1 0-3.8-1.6-3.9-3.6s1.4-3.8 3.4-4H52z" style="fill:#3c3f44"/>',
  'OrdersOutlinedIcon',
);
`},25850:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M80.9 10.9c1.2-1.2 3.1-1.2 4.2 0 1.2 1.2 1.2 3.1 0 4.2L42.7 57.5c-1.2 1.2-3.1 1.2-4.2 0s-1.2-3.1 0-4.2l42.4-42.4zM80 42c0-1.7 1.3-3 3-3s3 1.3 3 3v33c0 6.1-4.9 11-11 11H21c-6.1 0-11-4.9-11-11V21c0-6.1 4.9-11 11-11h32c1.7 0 3 1.3 3 3s-1.3 3-3 3H21c-2.8 0-5 2.2-5 5v54c0 2.8 2.2 5 5 5h54c2.8 0 5-2.2 5-5V42z"/>',
  'PageEditOutlinedIcon',
);
`},47284:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M73 11c6.1 0 11 4.9 11 11v60c0 2.4-2.7 3.8-4.7 2.5l-7.2-4.8-5.7 4.3c-1.4 1-3.4 1-4.8-.1L56 79.8 50.4 84c-1.4 1-3.4 1-4.8-.1L40 79.8 34.4 84c-1.4 1-3.4 1-4.8-.1l-5.7-4.3-7.2 4.8c-2 1.3-4.7-.1-4.7-2.5V22c0-6.1 4.9-11 11-11h50zm0 6H23c-2.8 0-5 2.2-5 5v54.4l3.7-2.5c1.5-.9 3.3-.9 4.7.1l5.6 4.2 5.6-4.2c1.4-1.1 3.4-1.1 4.8 0l5.6 4.2 5.6-4.2c1.4-1.1 3.4-1.1 4.8 0l5.6 4.2 5.6-4.2c1.4-1 3.2-1.1 4.6-.1l3.7 2.5V22c.1-2.8-2.1-5-4.9-5zM53 49c1.7 0 3 1.3 3 3s-1.3 3-3 3H33c-1.7 0-3-1.3-3-3s1.3-3 3-3h20zm10-16c1.7 0 3 1.3 3 3s-1.3 3-3 3H33c-1.7 0-3-1.3-3-3s1.3-3 3-3h30z"/>',
  'PaperOutlinedIcon',
);
`},8648:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M27 36v-7c0-11.6 9.4-21 21-21s21 9.4 21 21v7h1c6.1 0 11 4.9 11 11v30c0 6.1-4.9 11-11 11H26c-6.1 0-11-4.9-11-11V47c0-6.1 4.9-11 11-11h1zm6 0h30v-7c0-8.3-6.7-15-15-15s-15 6.7-15 15v7zM21 47v30c0 2.8 2.2 5 5 5h44c2.8 0 5-2.2 5-5V47c0-2.8-2.2-5-5-5H26c-2.8 0-5 2.2-5 5z"/>',
  'PasswordOutlinedIcon',
);
`},6708:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M68.3 56.5c9.1 3.3 13.8 13.2 10.8 22.3l-.3.8C75.6 88.5 64.8 93 56.4 90l-4-1.5h-.1c-12.8-5.9-24.4-16.6-30-27.8-6.7-13.2-8.4-30.3-3.5-43.9C22.4 7.1 32.2 2.7 41.7 6.2c9.3 3.4 14 13.6 10.6 22.9-2.4 6.5-8.2 10.5-14.9 11 .8 3.8 2.1 7.6 3.9 11.2C43.4 55.4 46 59 49 62c4.7-5.7 12.1-8.1 19.3-5.5z"/>',
  'PhoneFilledIcon',
);
`},89651:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M42.7 9.1c8.5 3.1 12.9 12.7 9.8 21.3-2.2 6.1-7.5 9.8-13.7 10.3.7 3.5 1.9 7.1 3.6 10.4 1.9 3.8 4.3 7.2 7.1 10 4.3-5.3 11.2-7.5 17.7-5.1 8.4 3.1 12.7 12.3 10 20.8l-.3.8c-3 8.2-12.9 12.5-20.6 9.7l-3.7-1.4h-.1c-11.9-5.7-22.5-15.7-27.7-26-6.1-12.3-7.8-28.2-3.2-40.8 3.3-9.1 12.3-13.2 21.1-10zm-2.1 5.6c-5.7-2.1-11.3.5-13.4 6.4-3.9 10.7-2.6 24.9 2.9 36.1 4.5 9 13.9 17.9 24.3 22.9l.4.2 3.5 1.3c4.7 1.7 10.9-1.1 12.8-5.8l.1-.2.2-.7.1-.2c1.6-5.3-1.1-10.9-6.2-12.9l-.3-.1c-3.9-1.4-8-.3-10.8 3l-.2.2c-2.2 2.8-6.4 3-8.9.5-3.2-3.2-6-7.2-8.2-11.6C35 50 33.7 46 32.8 42c-.7-3.5 1.7-6.8 5.2-7.2h.2c4-.3 7.2-2.6 8.5-6.3 2-5.4-.7-11.4-6-13.5l-.1-.3z"/>',
  'PhoneOutlinedIcon',
);
`},93551:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M88 51.9V72c0 6.1-4.9 11-11 11H19c-6.1 0-11-4.9-11-11V24c0-6.1 4.9-11 11-11h58c6.1 0 11 4.9 11 11v27.9zm-6-7V24c0-2.8-2.2-5-5-5H19c-2.8 0-5 2.2-5 5v32.3c1.3-.2 2.7-.3 4-.3 6.2 0 12.1 2.1 16.9 5.9.1.1.2.2.3.2C40 49.5 52.2 41 66 41c6.2 0 11.9 1.6 16 3.9zm0 7.7c-.5-.8-2-2-4.1-3.1C74.7 48 70.6 47 66 47c-11.4 0-21.5 7.2-25.4 17.7-.3.7-.7 1.9-1.3 3.6-.7 2-3.2 2.6-4.8 1.2-1.5-1.4-2.7-2.3-3.4-2.9-3.7-3-8.3-4.6-13.1-4.6-1.4 0-2.7.1-4 .4V72c0 2.8 2.2 5 5 5h58c2.8 0 5-2.2 5-5V52.6zM30 45c-5 0-9-4-9-9s4-9 9-9 9 4 9 9-4 9-9 9zm0-6c1.7 0 3-1.3 3-3s-1.3-3-3-3-3 1.3-3 3 1.3 3 3 3z"/>',
  'PictureOutlinedIcon',
);
`},85557:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm0 6c-18.8 0-34 15.2-34 34s15.2 34 34 34 34-15.2 34-34-15.2-34-34-34zm-7.7 17c.6 0 1.2.2 1.7.5l23.4 13.8c1.6.9 2.1 2.9 1.1 4.5-.3.5-.7.8-1.1 1.1L42 64.5c-1.6.9-3.6.4-4.5-1.1-.3-.5-.5-1.1-.5-1.7V34.2c0-1.7 1.5-3.2 3.3-3.2z"/>',
  'PlayCircleOutlinedIcon',
);
`},86589:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 9c21.5 0 39 17.5 39 39S69.5 87 48 87 9 69.5 9 48 26.5 9 48 9zm0 9c-16.6 0-30 13.4-30 30s13.4 30 30 30 30-13.4 30-30-13.4-30-30-30zm-8.7 14c.6 0 1.2.2 1.7.4l23.4 13.3c1.6.9 2.1 2.8 1.1 4.3-.3.4-.7.8-1.1 1.1L41 64.6c-1.6.9-3.6.4-4.5-1.1-.3-.5-.5-1.1-.5-1.7V35.2c0-1.8 1.5-3.2 3.3-3.2z"/>',
  'PlayCircleOutlinedBoldIcon',
);
`},94326:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M61.2 11.6c.1.1.1.2.2.3l2.7 5.3c.7 1.4 2.2 2.2 3.7 2.2l5.9-.3c2.2-.1 4.1 1.6 4.2 3.8v.4l-.3 5.9c-.1 1.6.8 3 2.2 3.7l5.3 2.7c2 1 2.7 3.4 1.7 5.4-.1.1-.1.2-.2.3l-3.2 5c-.8 1.3-.8 3 0 4.3l3.2 5c1.2 1.9.7 4.3-1.2 5.5-.1.1-.2.1-.3.2L79.8 64c-1.4.7-2.2 2.2-2.2 3.7l.3 5.9c.1 2.2-1.6 4.1-3.8 4.2h-.4l-5.9-.3c-1.6-.1-3 .8-3.7 2.2L61.4 85c-1 2-3.4 2.7-5.4 1.7-.1-.1-.2-.1-.3-.2l-5-3.2c-1.3-.8-3-.8-4.3 0l-5 3.2c-1.9 1.2-4.3.7-5.5-1.2-.1-.1-.1-.2-.2-.3L33 79.7c-.7-1.4-2.2-2.2-3.7-2.2l-5.9.3c-2.2.1-4.1-1.6-4.2-3.8v-.4l.3-5.9c.1-1.6-.8-3-2.2-3.7L12 61.4c-2-1-2.7-3.4-1.7-5.4.1-.1.1-.2.2-.3l3.2-5c.8-1.3.8-3 0-4.3l-3.2-5c-1.2-1.9-.7-4.3 1.2-5.5.1-.1.2-.1.3-.2l5.3-2.7c1.4-.7 2.2-2.2 2.2-3.7l-.3-5.9c-.1-2.2 1.6-4.1 3.8-4.2h.4l5.9.3c1.6.1 3-.8 3.7-2.2l2.7-5.3c1-2 3.4-2.7 5.4-1.7.1.1.2.1.3.2l5 3.2c1.3.8 3 .8 4.3 0l5-3.2c1.8-1.3 4.3-.7 5.5 1.1zm-3.7 40.9c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.3-5-5-5zm3-16C59 35 56.6 35 55 36.4l-.2.2-18.3 18.2c-1.6 1.6-1.6 4.1 0 5.6 1.5 1.6 3.9 1.6 5.5.2l.2-.2 18.3-18.3c1.5-1.5 1.5-4 0-5.6zm-21-2c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5z"/>',
  'PreferentialEventFilledIcon',
);
`},15723:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M34.4 11c11.2 0 20.3 9.1 20.4 20.3.8-.1 1.7-.1 2.5-.1C72 31.2 84 43.3 84 58.1S72 85 57.2 85h-7.3c-1.7 0-3-1.3-3-3s1.3-3 3-3h7.3C68.7 79 78 69.6 78 58.1s-9.3-20.9-20.8-20.9c-1.7 0-3.4.2-5.1.6-2.1.5-4.1-1.3-3.7-3.5.2-.9.3-1.9.3-2.9 0-8-6.4-14.5-14.4-14.5S20 23.5 20 31.5V49c0 1.7-1.3 3-3 3s-3-1.3-3-3V31.5C14 20.2 23.1 11 34.4 11zM17 60c1.7 0 3 1.3 3 3l.2 16H36c1.7 0 3 1.3 3 3s-1.3 3-3 3H17.2c-1.6 0-3-1.3-3-3L14 63c0-1.6 1.3-3 3-3z"/>',
  'PublicWelfareOutlinedIcon',
);
`},82334:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88c-7.3 0-14.4-2-20.5-5.7-.2-.1-.9-.5-1.9-1.1l-9.8 2.7c-2.2.6-4.3-1.4-3.7-3.7l2.7-9.8c-1-1.8-1.7-2.9-2-3.6C9.6 61.1 8 54.7 8 48 8 25.9 25.9 8 48 8zm0 55c-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3-1.3-3-3-3zm-.2-35c-4.5 0-8.7 2.3-11.1 5.9-.6 1-1.1 2-1.5 3.1-.5 1.6.4 3.3 1.9 3.8 1.6.5 3.3-.4 3.8-1.9.2-.6.5-1.1.8-1.7 1.3-2 3.6-3.2 6.1-3.2 4 0 7.2 3.1 7.2 7s-3.2 7-7.2 7c-1.7 0-3 1.3-3 3v6c0 1.7 1.3 3 3 3s3-1.3 3-3v-3.3C56.6 52.3 61 47.2 61 41c0-7.2-5.9-13-13.2-13z"/>',
  'QAFilledIcon',
);
`},15441:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M85 62c1.7 0 3 1.3 3 3v12c0 6.1-4.9 11-11 11H66c-1.7 0-3-1.3-3-3s1.3-3 3-3h11c2.8 0 5-2.2 5-5V65c0-1.7 1.3-3 3-3zm-74 0c1.7 0 3 1.3 3 3v12c0 2.8 2.2 5 5 5h11c1.7 0 3 1.3 3 3s-1.3 3-3 3H19c-6.1 0-11-4.9-11-11V65c0-1.7 1.3-3 3-3zm51-2c1.7 0 3 1.3 3 3v5h5c1.6 0 2.9 1.2 3 2.8v.2c0 1.7-1.3 3-3 3h-8c-1.7 0-3-1.3-3-3v-8c0-1.7 1.3-3 3-3zm-36 0c1.7 0 3 1.3 3 3v5h5c1.6 0 2.9 1.2 3 2.8v.2c0 1.7-1.3 3-3 3h-8c-1.7 0-3-1.3-3-3v-8c0-1.7 1.3-3 3-3zm22 0c1.7 0 3 1.3 3 3v8c0 1.7-1.3 3-3 3s-3-1.3-3-3v-5h-5c-1.6 0-2.9-1.2-3-2.8V63c0-1.7 1.3-3 3-3h8zm22-18c1.7 0 3 1.3 3 3v8c0 1.7-1.3 3-3 3s-3-1.3-3-3v-5h-5c-1.6 0-2.9-1.2-3-2.8V45c0-1.7 1.3-3 3-3h8zM44 22c3.9 0 7 3.1 7 7v14c0 3.9-3.1 7-7 7H30c-3.9 0-7-3.1-7-7V29c0-3.9 3.1-7 7-7h14zm0 6H30c-.6 0-1 .4-1 1v14c0 .6.4 1 1 1h14c.6 0 1-.4 1-1V29c0-.6-.4-1-1-1zm18-6c1.7 0 3 1.3 3 3v5h5c1.6 0 2.9 1.2 3 2.8v.2c0 1.7-1.3 3-3 3h-8c-1.7 0-3-1.3-3-3v-8c0-1.7 1.3-3 3-3zM77 8c6.1 0 11 4.9 11 11v12c0 1.7-1.3 3-3 3s-3-1.3-3-3V19c0-2.8-2.2-5-5-5H66c-1.7 0-3-1.3-3-3s1.3-3 3-3h11zM30 8c1.7 0 3 1.3 3 3s-1.3 3-3 3H19c-2.8 0-5 2.2-5 5v12c0 1.7-1.3 3-3 3s-3-1.3-3-3V19c0-6.1 4.9-11 11-11h11z"/>',
  'QRCodeOutlinedIcon',
);
`},2325:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M29.4 20c-3.4 0-6.2 1.2-8.6 3.1-2.2 2.1-3.4 5.1-3.4 8.6s1.2 6.2 3.4 8.2C23.2 42 26 43 29.6 43h.6c1.1 0 1.9-.1 2.6-.4-.8 10.3-6.4 18.6-16.8 25l5.2 8.4C36.4 68.2 44 55.8 44 38.9 44 26.4 39.2 20 29.4 20zm36.2 0c-3.4 0-6.4 1.2-8.8 3.1-2.2 2.1-3.4 5.1-3.4 8.6s1.2 6.2 3.4 8.2c2.4 2.1 5.4 3.1 8.8 3.1h.6c1.1 0 1.9-.1 2.6-.4-.6 10.3-6.2 18.6-16.8 25l5.4 8.4C72.6 68.2 80 55.8 80 38.9 80 26.4 75.2 20 65.6 20z"/>',
  'QuoteEndIcon',
);
`},66235:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M66.6 76c3.4 0 6.2-1.2 8.6-3.1 2.2-2.1 3.4-5.1 3.4-8.6s-1.2-6.2-3.4-8.2C72.8 54 70 53 66.4 53c-1.4 0-2.4 0-3.2.4.8-10.3 6.4-18.6 16.8-25L74.8 20C59.6 27.8 52 40.2 52 57.1 52 69.6 56.8 76 66.6 76zm-36.2 0c3.4 0 6.4-1.2 8.8-3.1 2.2-2.1 3.4-5.1 3.4-8.6s-1.2-6.2-3.4-8.2C36.8 54 33.8 53 30.4 53c-1.4 0-2.4 0-3.2.4.6-10.3 6.2-18.7 16.8-25.1L38.6 20C23.4 27.8 16 40.2 16 57.1 16 69.6 20.8 76 30.4 76z"/>',
  'QuoteStartIcon',
);
`},10689:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm0 6c-18.8 0-34 15.2-34 34s15.2 34 34 34 34-15.2 34-34-15.2-34-34-34zM36.1 31.7c1.3-1.1 3.2-.9 4.2.4l7.7 9.2 7.7-9.2c1.1-1.3 3-1.4 4.2-.4 1.3 1.1 1.4 3 .4 4.2L53.6 44H58c1.6 0 2.9 1.2 3 2.8v.2c0 1.7-1.3 3-3 3h-6.5v4H58c1.6 0 2.9 1.2 3 2.8v.2c0 1.7-1.3 3-3 3h-6.5v4c0 1.6-1.2 2.9-2.8 3h-.2c-1.7 0-3-1.3-3-3v-4H38c-1.6 0-2.9-1.2-3-2.8V57c0-1.7 1.3-3 3-3h7.5v-4H38c-1.6 0-2.9-1.2-3-2.8V47c0-1.7 1.3-3 3-3h4.4l-6.7-8.1c-1-1.2-.9-3 .2-4.1l.2-.1z"/>',
  'RMBCircleOutlinedIcon',
);
`},77461:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M45.5 53v-4H38c-1.7 0-3-1.3-3-3s1.3-3 3-3h4.4l-6.7-8.1c-1.1-1.3-.9-3.2.4-4.2 1.3-1.1 3.2-.9 4.2.4l7.7 9.2 7.7-9.2c1.1-1.3 3-1.4 4.2-.4 1.3 1.1 1.4 3 .4 4.2L53.6 43H58c1.7 0 3 1.3 3 3s-1.3 3-3 3h-6.5v4H58c1.7 0 3 1.3 3 3s-1.3 3-3 3h-6.5v4c0 1.7-1.3 3-3 3s-3-1.3-3-3v-4H38c-1.7 0-3-1.3-3-3s1.3-3 3-3h7.5zm31.6-8.6 4.9 2.7C81.5 28.7 66.5 14 48 14c-18.8 0-34 15.2-34 34s15.2 34 34 34c11.5 0 22-5.7 28.3-15.1.9-1.4 2.8-1.7 4.2-.8 1.4.9 1.7 2.8.8 4.2C73.9 81.2 61.5 88 48 88 25.9 88 8 70.1 8 48S25.9 8 48 8s40 17.9 40 40c0 1-.1 2.5-.2 4.4-.2 2.2-2.6 3.4-4.5 2.4l-9.1-5.1c-1.4-.8-2-2.6-1.1-4.1.7-1.5 2.6-2.1 4-1.2z"/>',
  'RMBRefundOutlinedIcon',
);
`},79521:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M28 48a20 20 0 1 0 40 0 20 20 0 1 0-40 0"/>',
  'RadioCheckedFilledIcon',
);
`},90953:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M58.2 13c4.3 0 7.8 3.5 7.8 7.8v.4l-.5 9.6h14.7c.3 0 .7 0 1 .1l.3.1c4.2.7 7 4.7 6.2 9l-7.1 36.9c-.6 3.5-3.8 6.1-7.4 6.1H22.8c-3.8 0-7.1-2.8-7.7-6.6L8.7 33.3c-.6-4.2 2.3-8.2 6.5-8.8.4-.1.8-.1 1.2-.1h13.9l-.3-3.2c-.2-4.2 3-7.8 7.2-8.2h21zm-28 17.4H16.1c-1 .1-1.6 1-1.5 2l6.5 43.1c.1.9.9 1.5 1.7 1.5h10l-.7-14.2-1.9-32.4zm28-11.4H37.7c-1 0-1.7.8-1.7 1.7v.1l2.1 41.4L39 77h18.2L60 20.9v-.1c0-1-.8-1.8-1.8-1.8zm22 17.8H65.8L63.2 77h9.9c.8 0 1.5-.6 1.6-1.5l7-36.7c.2-1-.5-1.9-1.4-2h-.1z"/>',
  'RankingOutlinedIcon',
);
`},54741:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M77.1 44.4c-1.4-.8-3.3-.3-4.1 1.1-.8 1.4-.3 3.3 1.1 4.1l9.1 5.1c1.9 1.1 4.3-.2 4.5-2.4.2-1.8.3-3.3.3-4.3C88 25.9 70.1 8 48 8S8 25.9 8 48s17.9 40 40 40c13.5 0 25.9-6.8 33.3-17.8.9-1.4.6-3.2-.8-4.2-1.4-.9-3.2-.6-4.2.8C70 76.3 59.5 82 48 82c-18.8 0-34-15.2-34-34s15.2-34 34-34c18.5 0 33.5 14.7 34 33.1l-4.9-2.7z"/>',
  'RefreshOutlinedIcon',
);
`},44890:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M14 87c-1.7 0-3-1.3-3-3 0-1.6 1.2-2.9 2.8-3H17V54c0-16.9 13.6-30.7 30.5-31h.5c16.9 0 30.7 13.6 31 30.5V81h3c1.7 0 3 1.3 3 3 0 1.6-1.2 2.9-2.8 3H14zm34-58c-13.7 0-24.8 11-25 24.6V81h50V54c0-13.5-10.8-24.6-24.2-25H48zm21.1-18.3c1.2-1 3-1 4.1.1 1.1 1.1 1.2 2.9.1 4.1l-.1.1-4.2 4.3-.1.1c-1.2 1-3 1-4.1-.1-1.1-1.1-1.2-2.9-.1-4.1l.1-.1 4.2-4.2.1-.2zm-42.2 0 .1.1 4.2 4.2c1.2 1.2 1.2 3.1 0 4.2-1.1 1.1-2.9 1.2-4.1.1H27L22.8 15c-1.2-1.2-1.2-3.1 0-4.2 1.1-1.2 2.9-1.2 4.1-.1zm21-4.7c1.6 0 2.9 1.2 3 2.8l.1.2.1 6c0 1.7-1.3 3-3 3-1.6 0-2.9-1.2-3-2.8V15L45 9c0-1.6 1.3-3 2.9-3z"/>',
  'ReportOutlinedIcon',
);
`},872:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M28 10c1.7 0 3 1.3 3 3 0 1.6-1.2 2.9-2.8 3H21c-2.7 0-4.9 2.1-5 4.8V75c0 2.7 2.1 4.9 4.8 5H75c2.7 0 4.9-2.1 5-4.8V21c0-2.7-2.1-4.9-4.8-5H68c-1.7 0-3-1.3-3-3 0-1.6 1.2-2.9 2.8-3H75c6 0 10.8 4.8 11 10.7V75c0 6-4.8 10.8-10.7 11H21c-6 0-10.8-4.8-11-10.7V21c0-6 4.8-10.8 10.7-11H28zm20.3 0c1.6 0 2.9 1.3 3 2.8v.2L51 56.9l9-9c1.1-1.1 2.9-1.2 4.1-.1l.1.1c1.1 1.1 1.2 2.9.1 4.1l-.1.1-14.1 14.2c-1.1 1.1-2.9 1.2-4.1.1l-.1-.1-14.2-14.2c-1.2-1.2-1.2-3.1 0-4.2 1.1-1.1 2.9-1.2 4.1-.1l.1.1 9 9 .4-43.9c0-1.7 1.3-3 3-3z"/>',
  'SaveOutlinedIcon',
);
`},70141:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M65 16c-1.7 0-3-1.3-3-3s1.3-3 3-3h14c3.9 0 7 3.1 7 7v14c0 1.7-1.3 3-3 3s-3-1.3-3-3V17c0-.6-.4-1-1-1H65zm15 49c0-1.7 1.3-3 3-3s3 1.3 3 3v14c0 3.9-3.1 7-7 7H65c-1.7 0-3-1.3-3-3s1.3-3 3-3h14c.6 0 1-.4 1-1V65zM31 80c1.7 0 3 1.3 3 3s-1.3 3-3 3H17c-3.9 0-7-3.1-7-7V65c0-1.7 1.3-3 3-3s3 1.3 3 3v14c0 .6.4 1 1 1h14zM16 31c0 1.7-1.3 3-3 3s-3-1.3-3-3V17c0-3.9 3.1-7 7-7h14c1.7 0 3 1.3 3 3s-1.3 3-3 3H17c-.6 0-1 .4-1 1v14zm59 14c1.7 0 3 1.3 3 3s-1.3 3-3 3H21c-1.7 0-3-1.3-3-3s1.3-3 3-3h54z"/>',
  'ScanOutlinedIcon',
);
`},7579:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path class="st0" d="M88.2 48c0 11.1-3.9 20.6-11.8 28.4-7.8 7.8-17.3 11.8-28.4 11.8-11.1 0-20.6-3.9-28.4-11.8C11.8 68.6 7.8 59.1 7.8 48c0-11.1 3.9-20.6 11.8-28.4C27.4 11.8 36.9 7.8 48 7.8c11.1 0 20.6 3.9 28.4 11.8 7.8 7.8 11.8 17.3 11.8 28.4Zm-8 0c0-8.9-3.1-16.5-9.4-22.8-6.3-6.3-13.9-9.4-22.8-9.4s-16.5 3.1-22.8 9.4c-6.3 6.3-9.4 13.9-9.4 22.8s3.1 16.5 9.4 22.8c6.3 6.3 13.9 9.4 22.8 9.4s16.5-3.1 22.8-9.4c6.3-6.3 9.4-13.9 9.4-22.8ZM44.1 61.5c-1.8-.6-3.5-1.9-5-3.7-1-1.2-2.7-1.8-4.3-1.4-2.3.5-3.7 2.8-3.2 5.1.2.7.5 1.3.9 1.8 2.6 3.1 5.5 5.2 8.8 6.3 3.3 1.2 6.9 1.3 10.7.4 3.8-.9 6.9-2.6 9.4-5 1.3-1.3 2.4-2.8 3.3-4.5.4 0 .7 0 1.1-.1 2.3-.5 3.7-2.8 3.2-5.1-.2-1-.8-1.9-1.7-2.5L64.9 51c-.9-.7-2.1-.9-3.2-.8s-2.1.8-2.8 1.7c-.3.4-.6.9-.7 1.5-.6 2.3-1.5 4.2-2.9 5.5-1.3 1.3-3.1 2.2-5.2 2.7-2.2.5-4.2.5-5.9-.2Z"/>',
  'ScheduleIcon',
);
`},23605:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M46.629 3c24.095 0 43.628 19.5 43.628 43.555a43.352 43.352 0 0 1-9.952 27.693l11.406 11.306a4.35 4.35 0 0 1 .022 6.16 4.368 4.368 0 0 1-6.17.021L71.816 78.108a4.343 4.343 0 0 1-1.263-3.567 4.36 4.36 0 0 1 1.168-3.766c6.256-6.458 9.81-15.054 9.81-24.22 0-19.244-15.626-34.844-34.902-34.844-19.277 0-34.903 15.6-34.903 34.844S27.352 81.4 46.629 81.4c3.98 0 7.862-.664 11.535-1.947a4.365 4.365 0 0 1 5.559 2.672 4.354 4.354 0 0 1-2.677 5.55 43.634 43.634 0 0 1-14.417 2.436C22.533 90.11 3 70.61 3 46.555 3 22.5 22.533 3 46.629 3Z"/>',
  'SearchGapOutlinedIcon',
);
`},24939:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M46.3 8c21.2 0 38.3 17.1 38.3 38.3 0 9.7-3.6 18.5-9.5 25.2l12.1 12.1c1 1 1 2.6 0 3.6s-2.6 1-3.6 0l-12-12.1C64.8 81 56 84.6 46.3 84.6 25.1 84.6 8 67.5 8 46.3S25.1 8 46.3 8zm0 6C28.5 14 14 28.5 14 46.3s14.4 32.3 32.3 32.3 32.3-14.4 32.3-32.3S64.1 14 46.3 14z"/>',
  'SearchOutlinedIcon',
);
`},99289:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M47.5 6.6c21.9 0 39.7 17.8 39.7 39.7s-3.3 18-8.7 24.8l12.2 12.1c1.7 1.7 1.7 4.4 0 6.1-1.7 1.7-4.4 1.7-6.1 0L72.4 77.2c-6.8 5.5-15.4 8.7-24.8 8.7-21.9 0-39.7-17.8-39.7-39.7S25.6 6.6 47.5 6.6Zm0 8.6c-17.2 0-31.1 13.9-31.1 31.1s13.9 31.1 31.1 31.1 31.1-13.9 31.1-31.1-13.9-31.1-31.1-31.1Z"/>',
  'SearchOutlinedBoldIcon',
);
`},22855:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m88.5 51.8-17.1 31c-1.2 2.2-3.5 3.6-6.1 3.6h-34c-2.5 0-4.8-1.4-6.1-3.6l-17.1-31c-1.2-2.1-1.2-4.7 0-6.8l17.1-31c1.2-2.2 3.5-3.6 6.1-3.6h34c2.5 0 4.8 1.4 6.1 3.6l17.1 31c1.2 2.1 1.2 4.7 0 6.8zm-5.2-2.9c.2-.3.2-.7 0-1l-17.1-31c-.2-.3-.5-.5-.9-.5H31.5c-.4 0-.7.2-.9.5l-17.1 31c-.2.3-.2.7 0 1l17.1 31c.2.3.5.5.9.5h33.9c.4 0 .7-.2.9-.5l17-31zM48.2 64c-8.8 0-16-7.2-16-16s7.2-16 16-16 16 7.2 16 16-7.2 16-16 16zm0-6c5.5 0 10-4.5 10-10s-4.5-10-10-10-10 4.5-10 10 4.4 10 10 10z"/>',
  'SettingsOutlinedIcon',
);
`},57152:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M74.707 7.75A13.533 13.533 0 0 1 88.25 21.304v53.404A13.514 13.514 0 0 1 74.71 88.25h-53.4A13.535 13.535 0 0 1 7.75 74.708V21.304A13.556 13.556 0 0 1 21.31 7.753h.02l3.697.025a2.873 2.873 0 0 1-.02 5.746h-.02l-3.686-.027a7.814 7.814 0 0 0-7.805 7.807v9.454l.01.003 68.999.002v-9.46a7.774 7.774 0 0 0-2.278-5.524 7.743 7.743 0 0 0-5.515-2.289h-3.605a2.869 2.869 0 1 1-.003-5.737ZM13.506 36.507h-.01v38.2c0 2.086.815 4.041 2.29 5.516a7.76 7.76 0 0 0 5.525 2.281h53.4a7.737 7.737 0 0 0 5.513-2.281 7.74 7.74 0 0 0 2.28-5.515V36.509l-68.998-.002Zm46.955 6.205c1.094 0 2.092.613 2.576 1.58a2.805 2.805 0 0 1-.296 2.98c-.014.016-.715.927-1.755 2.477l-.256.384a72.424 72.424 0 0 0-3.528 5.927c-1.583 2.98-2.84 5.884-3.736 8.633-1.09 3.341-1.642 6.444-1.642 9.222 0 1.566-1.286 2.835-2.872 2.835-1.586 0-2.871-1.27-2.871-2.835 0-3.386.652-7.093 1.937-11.019 1.005-3.068 2.4-6.286 4.148-9.564a77.957 77.957 0 0 1 2.88-4.95h-17.59c-1.587 0-2.873-1.27-2.873-2.835 0-1.566 1.286-2.835 2.872-2.835ZM40.327 5.833c1.586 0 2.872 1.27 2.872 2.835v5.675c0 .752-.303 1.473-.842 2.004a2.89 2.89 0 0 1-2.03.83c-1.586 0-2.872-1.269-2.872-2.834V8.668c0-1.565 1.286-2.835 2.872-2.835Zm17.263 0c1.586 0 2.871 1.27 2.871 2.835v5.675c0 .752-.302 1.473-.84 2.004a2.89 2.89 0 0 1-2.031.83c-1.586 0-2.872-1.269-2.872-2.834V8.668c0-1.565 1.286-2.835 2.872-2.835Z"/>',
  'SevenDayCalendarIcon',
);
`},74401:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M47 12c1.7 0 3 1.3 3 3s-1.3 3-3 3H24c-5 0-9 4-9 9v42c0 5 4 9 9 9h48c5 0 9-4 9-9V49c0-1.7 1.3-3 3-3s3 1.3 3 3v20c0 8.3-6.7 15-15 15H24c-8.3 0-15-6.7-15-15V27c0-8.3 6.7-15 15-15h23zm27.1.9 12 12c1.9 1.9.6 5.1-2.1 5.1h-7.9C61.8 30 50 41 49 55.2c-.1 1.7-1.6 2.9-3.2 2.8-1.7-.1-2.9-1.6-2.8-3.2C44.2 37.4 58.7 24 76.1 24h.7l-6.9-6.9c-1.1-1.1-1.2-2.9-.1-4.1l.1-.1c1.1-1.2 3-1.2 4.2 0z"/>',
  'ShareIcon',
);
`},97957:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M34 76c2.8 0 5 2.2 5 5s-2.2 5-5 5-5-2.2-5-5 2.2-5 5-5zm32 0c2.8 0 5 2.2 5 5s-2.2 5-5 5-5-2.2-5-5 2.2-5 5-5zM13.8 11l.1.2 3.3 11.5c.4-.2.8-.3 1.2-.5.6-.2 1.2-.2 1.8-.2h59.5c3.9 0 7 3.1 7 7 0 .6-.1 1.2-.2 1.8l-9.8 36c-.8 3-3.6 5.2-6.8 5.2H30.1c-3.2 0-5.9-2.1-6.8-5.2l-6.9-25.4c-.1-.1-.2-.3-.2-.5l-.1-.2-8-28c-.5-1.6.5-3.3 2.1-3.7 1.5-.3 3.1.5 3.6 2zm66 17H19.9c-.5.1-.8.7-.7 1.2l9.8 36c.1.4.5.7 1 .7h39.9c.5 0 .8-.3 1-.7l9.8-36v-.3c.1-.5-.4-.9-.9-.9zM63 52c1.7 0 3 1.3 3 3 0 1.6-1.2 2.9-2.8 3H37c-1.7 0-3-1.3-3-3 0-1.6 1.2-2.9 2.8-3H63z"/>',
  'ShoppingCartOutlinedIcon',
);
`},4920:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c3.1 0 6.1.4 9 1v27c-2.5-1.9-5.6-3-9-3-8.3 0-15 6.7-15 15s6.7 15 15 15 15-6.7 15-15V11c14.7 5.8 25 20.2 25 37 0 22.1-17.9 40-40 40S8 70.1 8 48 25.9 8 48 8z"/>',
  'ShowFilledIcon',
);
`},43835:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M57 36c3.6 2.7 6 7.1 6 12 0 8.3-6.7 15-15 15s-15-6.7-15-15 6.7-15 15-15c3.4 0 6.5 1.1 9 3V17c0-1.7 1.3-3 3-3s3 1.3 3 3v31c0 1.7-1.3 3-3 3s-3-1.3-3-3V36zM48 8c1.7 0 3 1.3 3 3s-1.3 3-3 3c-18.8 0-34 15.2-34 34s15.2 34 34 34 34-15.2 34-34c0-5.5-1.3-10.8-3.8-15.6-.8-1.5-.2-3.3 1.3-4 1.5-.8 3.3-.2 4 1.3 3 5.6 4.5 11.8 4.5 18.3 0 22.1-17.9 40-40 40S8 70.1 8 48 25.9 8 48 8zm0 49c5 0 9-4 9-9s-4-9-9-9-9 4-9 9 4 9 9 9zm20-31c-5.8 0-11-4-11-9s5.2-9 11-9c5.9 0 11 3.8 11 9s-5.1 9-11 9zm0-6c2.9 0 5-1.6 5-3s-2.1-3-5-3c-2.8 0-5 1.7-5 3s2.2 3 5 3z"/>',
  'ShowOutlinedIcon',
);
`},81139:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path class="st0" d="M39.8 7.7v.2c0 1.4-.6 2.4-1.4 3.2v10.7c-1.2-.5-2.3-1.3-3.2-2.3v-8.4c-.8-.7-1.3-1.6-1.3-3v-.3c0-.8.4-1.6 1-1.8.2-1.3 1.1-2.2 2.1-2.2s1.8.9 2.1 2.2c.5.3.8 1 .8 1.8Zm27 84.5c2.4 2.1 4 .8 4.2-.2 0-.1 0-.2-.1-.3-.2-.1-.4-.2-.6-.4l-.7-.5c-1.1-.9-2.4-2.4-3.8-4.8-3.3-5.6-6.8-17-5.7-22.6v-.3h-.6c-1.6.8-3.2 1.3-4.9 1.1h-.1s.1-.1.4-.2c1.9-.7 3.3-1.5 4.1-2.3.5-.5.9-1 1.1-1.4 1.2-2.3 1.2-4.3.9-15-.1-3.8-.4-14 5-18.7 1.2-1 3.5-3 4.7-3.8 3.9-2.5 9.1-7.7 18-8.3 1.4 0 3.1-2.4-1.4-2.9-4.8-.6-10-.9-16.5 2.5-2.7 1.4-12.7 9.3-21.1 9.4v-8.9c1.2-.7 2-1.6 2-3v-.2c0-.7-.5-1.4-1.3-1.6-.4-1.2-1.6-2.1-3.1-2.1s-2.8.9-3.1 2c-.8.2-1.5.9-1.5 1.7v.3c0 1.3.8 2.1 1.9 2.8v8.7c0 .1 0 .2-.2.3-1 .3-3.9-.5-7.9-2.6-.2-.1-.5-.2-.7-.4-2.1-1.1-5.2-2.8-9.6-2.4-4.7.4-9.3 3.4-11.3 4.8-.1 0-.4.3-.6.5h-.2s.2-.4.7-.9c2.1-2.2 4.7-4.1 8.3-5.4 2-.7 4.1-.8 6.1-.6 0 0 .2-.1 0-.2-2.8-.6-5.3-.9-8.3-.4-7.8 1.5-11.4 7-12.8 9.9-.3.5-.3.9-.1 1.1 0 0 .1 0 .2.1 0 .1.6.1 1.6 0 1.4-.2 3.5-.3 5.9 0 1.1.1 2.1.3 3.1.5 5.4 1.1 11.1 4.2 11.7 8.9.5 4.3.7 13.4.4 18.7-.2 3.3.3 5.2 1.4 5.7.4.1.4 1.4.2 3.8l-.2 2c-.5 6.2-1.2 13.2-6.1 20.2-1.3 1.9-3 3.6-4.7 5.7v.2s0 .2.2.3c.6.4 2.5 1.2 4.4-.7 1.4-1.4 3.2-3.2 5.1-5.8 2.8-3.6 5.1-8 6.5-11.9 2.1-5.5 2.9-8.9 2.6-10.4.9.3 1.7.4 2.2.3 1.2 16.9 1.9 26.1 2.1 27.8.3 2.7 3.4 1.9 3.5 0 0-1.5 1.6-21.9 2.1-27.1 0-.6.2-.6.4-.7.6 0 1.2-.2 1.7-.5.1 0 .1.1.1.6 0 .6 0 1.5.2 2.7 1.1 6 5.5 18.7 14.4 24.9Z"/>',
  'SiffHomeIcon',
);
`},30982:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm13.4 46.7c-2.5 5-7.6 8.3-13.4 8.3-5.8 0-10.9-3.3-13.4-8.3-.7-1.5-2.5-2.1-4-1.4-1.5.7-2.1 2.5-1.4 4C32.7 64.4 39.9 69 48 69c8.1 0 15.3-4.6 18.8-11.7.7-1.5.1-3.3-1.4-4-1.4-.7-3.2-.1-4 1.4z"/>',
  'SmileFilledIcon',
);
`},84907:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 88C25.9 88 8 70.1 8 48S25.9 8 48 8s40 17.9 40 40-17.9 40-40 40zm0-6c18.8 0 34-15.2 34-34S66.8 14 48 14 14 29.2 14 48s15.2 34 34 34zM34.6 64.2c-1.3-1.1-1.4-3-.4-4.2 1.1-1.3 3-1.4 4.2-.4 2.7 2.2 6 3.5 9.6 3.5 3.6 0 6.9-1.2 9.6-3.5 1.3-1.1 3.2-.9 4.2.4 1.1 1.3.9 3.2-.4 4.2C57.7 67.3 53 69 48 69s-9.7-1.7-13.4-4.8z"/>',
  'SmileOutlinedIcon',
);
`},23472:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M54.39 79.455V2.27a2.27 2.27 0 0 1 .634-1.615c.415-.427.98-.663 1.567-.654h5.224a2.16 2.16 0 0 1 1.573.65c.418.424.654 1.005.654 1.61v54.877c0 1.245.976 2.26 2.184 2.26h9.635c.795.02 1.518.483 1.888 1.209a2.32 2.32 0 0 1-.106 2.288L58.372 90.208a2.132 2.132 0 0 1-2.44.841c-.905-.302-1.513-1.176-1.5-2.156l-.034-9.438h-.009Zm-12.762-62.91V93.74c0 .6-.231 1.174-.642 1.598a2.16 2.16 0 0 1-1.55.662h-5.157a2.135 2.135 0 0 1-1.558-.654 2.27 2.27 0 0 1-.634-1.606V38.863c0-1.248-.982-2.26-2.193-2.26H20.26a2.18 2.18 0 0 1-1.979-1.154 2.32 2.32 0 0 1 .078-2.342l19.27-27.315a2.157 2.157 0 0 1 2.452-.835c.906.3 1.521 1.169 1.522 2.15l.026 9.438Z"/>',
  'SortIcon',
);
`},64374:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm0 6c-18.8 0-34 15.2-34 34s15.2 34 34 34 34-15.2 34-34-15.2-34-34-34zm2 12.4c1.2.5 2.2 1.5 2.7 2.8l3.5 8.6 9.1.7c2.8.2 4.9 2.7 4.7 5.5-.1 1.3-.7 2.6-1.8 3.5l-6.9 6.1 2.1 9.1c.6 2.8-1 5.5-3.8 6.2-1.3.3-2.7.1-3.9-.6L48 63.4l-7.7 4.8c-2.4 1.5-5.6.7-7.1-1.7-.7-1.2-.9-2.5-.6-3.8l2.1-9.1-6.9-6.1c-2.1-1.8-2.4-5.1-.6-7.2.9-1 2.1-1.7 3.5-1.8l9.1-.7 3.5-8.6c1-2.6 4.1-3.9 6.7-2.8zm-2 7.1-2.9 7c-.7 1.8-2.4 3-4.3 3.2l-7.6.6 5.8 5.1c1.4 1.3 2.1 3.2 1.6 5.1L38.9 62l6.4-4c1.6-1 3.7-1 5.4 0l6.4 4-1.8-7.5c-.4-1.9.2-3.8 1.6-5.1l5.8-5.1-7.6-.6c-1.9-.2-3.6-1.4-4.3-3.2l-2.8-7z"/>',
  'StarCircleOutlinedIcon',
);
`},39009:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M31.4 85.9c-3.4 2.1-7.8 1-9.8-2.4-1-1.6-1.3-3.5-.8-5.4l4.4-18.6c.1-.4 0-.9-.4-1.2L10.5 45.9c-3-2.6-3.3-7.1-.8-10.1 1.2-1.5 3-2.4 4.8-2.5l18.7-1.5c.4 0 .8-.3.9-.7l7.2-17.6c1.5-3.7 5.7-5.4 9.3-3.9 1.7.7 3.1 2.1 3.8 3.9l7.2 17.6c.2.4.5.7.9.7l18.7 1.5c3.9.3 6.8 3.8 6.5 7.7-.1 1.9-1 3.6-2.4 4.9l-14 12.5c-.3.3-.5.8-.4 1.2l4.4 18.6c.9 3.8-1.4 7.7-5.3 8.6-1.8.4-3.8.1-5.4-.9l-16-10c-.3-.2-.8-.2-1.1 0l-16.1 10z"/>',
  'StarFilledIcon',
);
`},15255:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M47.4 70 26.3 84.6c-.9.6-2.2.4-2.8-.5-.3-.5-.4-1.1-.3-1.7l7.5-24.5c.1-.4 0-.8-.4-1.1L9.8 41.3c-.9-.7-1.1-1.9-.4-2.8.4-.5.9-.8 1.6-.8l25.8-.5c.4 0 .8-.3.9-.7l8.5-24.2c.4-1 1.5-1.6 2.5-1.2.6.2 1 .7 1.2 1.2l8.5 24.2c.1.4.5.7.9.7l25.7.5c1.1 0 2 .9 2 2 0 .6-.3 1.2-.8 1.5L65.7 56.8c-.3.3-.5.7-.4 1.1l7.5 24.5c.3 1.1-.3 2.2-1.3 2.5-.6.2-1.2.1-1.7-.3L48.6 70c-.4-.2-.8-.2-1.2 0z"/>',
  'StarFilledSharpIcon',
);
`},26968:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M31.4 85.9c-3.4 2.1-7.8 1-9.8-2.4-1-1.6-1.3-3.5-.8-5.4l4.4-18.6c.1-.4 0-.9-.4-1.2L10.5 45.9c-3-2.6-3.3-7.1-.8-10.1 1.2-1.5 3-2.4 4.8-2.5l18.7-1.5c.4 0 .8-.3.9-.7l7.2-17.6c1.5-3.7 5.7-5.4 9.3-3.9 1.7.7 3.1 2.1 3.8 3.9l7.2 17.6c.2.4.5.7.9.7l18.7 1.5c3.9.3 6.8 3.8 6.5 7.7-.1 1.9-1 3.6-2.4 4.9l-14 12.5c-.3.3-.5.8-.4 1.2l4.4 18.6c.9 3.8-1.4 7.7-5.3 8.6-1.8.4-3.8.1-5.4-.9l-16-10c-.3-.2-.8-.2-1.1 0l-16.1 10zm20.3-15 16 10c.3.1.6.1.9.1.6-.1 1-.8.8-1.4L65 60.9c-.6-2.6.3-5.3 2.3-7.1l14.3-12.4c.2-.2.4-.5.4-.8.1-.7-.4-1.2-1-1.3l-18.7-1.5c-2.7-.2-5-1.9-6-4.4L49 15.7c-.1-.3-.3-.5-.6-.6-.6-.2-1.2 0-1.4.6l-7.2 17.6c-1 2.5-3.3 4.2-6 4.4L15 39.3c-.3 0-.6.2-.7.4-.4.5-.4 1.3.1 1.7l14.3 12.4c2 1.8 2.9 4.5 2.3 7.1l-4.4 18.6c-.1.3 0 .7.1.9.3.5 1 .7 1.5.4l16-10c2.4-1.3 5.2-1.3 7.5.1z"/>',
  'StarOutlinedIcon',
);
`},10450:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M72 0c13.255 0 24 10.745 24 24v48c0 13.255-10.745 24-24 24H24C10.745 96 0 85.255 0 72V24C0 10.745 10.745 0 24 0h48ZM50.17 11.417a5.04 5.04 0 0 0-6.462 1.966l-.242.455-7.274 15.497a5.04 5.04 0 0 1-3.257 2.726l-.544.114-16.667 2.547a5.04 5.04 0 0 0-3.208 8.088l.362.414 12.374 12.682a5.04 5.04 0 0 1 1.428 3.739l-.061.592-2.877 17.638a5.04 5.04 0 0 0 6.917 5.462l.495-.24 14.436-7.98a5.04 5.04 0 0 1 4.36-.248l.516.248 14.436 7.98a5.04 5.04 0 0 0 7.47-4.71l-.057-.512-2.877-17.638a5.04 5.04 0 0 1 .976-3.88l.39-.45 12.374-12.683a5.04 5.04 0 0 0-2.34-8.399l-.506-.103-16.667-2.547a5.04 5.04 0 0 1-3.537-2.35l-.264-.49-7.273-15.497a5.04 5.04 0 0 0-2.421-2.42Z"/>',
  'StarRoundedFilledIcon',
);
`},25509:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path class="st0" d="m6.1 31.5 9.5-17.9C17.5 9.8 20.8 8 25.3 8h46.6c4.5 0 7.8 1.9 9.7 5.7l9.5 17.8c3.2 6.3 2.1 11.8-3.3 16.6l-1.2.9v23c0 4.4-1.6 8.2-4.7 11.3C78.8 86.4 75 88 70.6 88h-44c-4.4 0-8.2-1.6-11.3-4.7-3.1-3.1-4.7-6.9-4.7-11.3V49l-1.2-.9C4 43.3 2.9 37.8 6.1 31.6Zm12.5 19.8V72c0 2.2.8 4.1 2.3 5.7 1.6 1.6 3.4 2.3 5.7 2.3h44c2.2 0 4.1-.8 5.7-2.3 1.6-1.6 2.3-3.4 2.3-5.7V51.3c-2.6 0-4.9-.8-7-2.3l-6.3-4.4-.7.8c-3.7 3.9-8.4 6.1-14 6.6s-10.7-.9-15-4.2c-1-.7-1.9-1.5-2.7-2.4l-.7-.8-6.3 4.4c-2.1 1.5-4.5 2.2-7 2.3Zm4.1-33.9-9.5 17.8c-1.3 2.6-.8 4.8 1.5 6.9 2 1.8 4.1 1.9 6.4.3l6.6-4.5c3.6-2.5 6.9-2.1 9.8 1l1 1c.5.5 1 1 1.6 1.4 2.8 2 6 2.9 9.7 2.6 3.6-.3 6.6-1.6 8.9-4.1l1-1c3-3.1 6.2-3.5 9.8-1l6.6 4.5c2.3 1.6 4.4 1.4 6.4-.3 2.3-2 2.8-4.3 1.5-6.8l-9.5-17.9c-.5-.9-1.3-1.3-2.6-1.3H25.3c-1.3 0-2.1.4-2.6 1.3Z"/>',
  'StoreIcon',
);
`},76604:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M68.7 80H27.3c-1.8 0-3.3-1.8-3.3-4s1.5-4 3.3-4h41.4c1.8 0 3.3 1.8 3.3 4s-1.5 4-3.3 4m15.4-26.7c-1 .1-1.9.2-2.9.2-5.2 0-10.3-1.7-14.4-4.7-1.3-1-3.1-1-4.4 0-4.1 3.1-9.2 4.8-14.4 4.7-5.2 0-10.3-1.7-14.4-4.7-1.3-1-3.1-1-4.4 0-4.9 3.6-11.2 5.2-17.3 4.5-1-.1-2 .2-2.7.8S8 55.7 8 56.6v28.6C8 89 11.1 92 14.9 92h66.3c3.8 0 6.9-3 6.9-6.8V56.6c-.1-2-1.9-3.5-4-3.3m10.6-28L87.1 9.9C85.2 6.3 81.6 4 77.7 4H18.3c-3.9 0-7.6 2.3-9.4 5.9L1.3 25.3c-4.2 10 2 21.8 12.6 22.7 5.9.5 11.6-2.3 14.9-7.3.6-1 1.7-1.5 2.8-1.5 1.1 0 2.2.6 2.8 1.5C37.5 45.2 42.6 48 48 48s10.5-2.8 13.5-7.4c.6-1 1.7-1.6 2.8-1.6s2.2.6 2.8 1.6c3.3 5 9 7.8 14.9 7.3 10.6-.8 16.9-12.6 12.7-22.6"/>',
  'StoreFilledIcon',
);
`},96675:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm17.1 27.9c-1.2-1.2-3.1-1.2-4.2 0L43 53.8l-7.9-7.9c-1.2-1.2-3.1-1.2-4.2 0s-1.2 3.1 0 4.2l10 10c1.2 1.2 3.1 1.2 4.2 0l20-20c1.2-1.2 1.2-3.1 0-4.2z"/>',
  'SuccessCircleFilledIcon',
);
`},82827:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm20.5 26.3c-1.9-1.8-5-1.7-6.9.1l-20 20-7.2-7.2c-1.9-1.9-5-1.9-6.9-.1s-2 4.8-.1 6.7l10.7 10.7c1.9 1.9 5.1 1.9 7 0L68.6 41c1.9-1.9 1.8-4.9-.1-6.7z"/>',
  'SuccessCircleFilledBoldIcon',
);
`},58076:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm0 6c-18.8 0-34 15.2-34 34s15.2 34 34 34 34-15.2 34-34-15.2-34-34-34zm17.1 21.9c1.2 1.2 1.2 3.1 0 4.2l-20 20c-1.2 1.2-3.1 1.2-4.2 0l-10-10c-1.2-1.2-1.2-3.1 0-4.2s3.1-1.2 4.2 0l7.9 7.9 17.9-17.9c1.1-1.2 3-1.2 4.2 0z"/>',
  'SuccessCircleOutlinedIcon',
);
`},47693:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M21.1 43.9 39 61.8l34.9-34.9c1.2-1.2 3.1-1.2 4.2 0 1.2 1.2 1.2 3.1 0 4.2l-37 37c-1.2 1.2-3.1 1.2-4.2 0l-20-20c-1.2-1.2-1.2-3.1 0-4.2s3-1.2 4.2 0z"/>',
  'SuccessFilledIcon',
);
`},11667:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m28 44.7 12.3 12.1L68 29.4c1.8-1.8 4.8-1.8 6.6 0 1.8 1.8 1.8 4.7 0 6.5l-31 30.7c-1.8 1.8-4.8 1.8-6.6 0L21.4 51.3c-1.8-1.8-1.8-4.7 0-6.5 1.8-1.8 4.7-1.9 6.6-.1z"/>',
  'SuccessFilledBoldIcon',
);
`},68697:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m75.3 70.6 1.8 1.8c1.2 1.2 1.2 3.1 0 4.2-1.2 1.2-3.1 1.2-4.2 0l-1.8-1.8c-1.2-1.2-1.2-3.1 0-4.2 1.1-1.2 3-1.2 4.2 0zm-49.9 0c1.2 1.2 1.2 3.1 0 4.2l-1.8 1.8c-1.2 1.2-3.1 1.2-4.2 0-1.2-1.2-1.2-3.1 0-4.2l1.8-1.8c1.2-1.2 3.1-1.2 4.2 0zM47.8 20c15.5 0 28 12.5 28 28s-12.5 28-28 28-28-12.5-28-28 12.5-28 28-28zm0 6c-12.2 0-22 9.8-22 22s9.8 22 22 22 22-9.8 22-22-9.9-22-22-22zM24 19.2l1.8 1.8c1.2 1.2 1.2 3.1 0 4.2-1.2 1.2-3.1 1.2-4.2 0l-1.8-1.8c-1.2-1.2-1.2-3.1 0-4.2 1.1-1.1 3-1.1 4.2 0zm52.8 0c1.2 1.2 1.2 3.1 0 4.2L75 25.2c-1.2 1.2-3.1 1.2-4.2 0-1.2-1.2-1.2-3.1 0-4.2l1.8-1.8c1.1-1.1 3-1.1 4.2 0zM48.2 5c1.7 0 3 1.3 3 3v5c0 1.7-1.3 3-3 3s-3-1.3-3-3V8c0-1.7 1.4-3 3-3zM91 47.8c0 1.7-1.3 3-3 3h-5c-1.7 0-3-1.3-3-3s1.3-3 3-3h5c1.7 0 3 1.3 3 3zm-75 0c0 1.7-1.3 3-3 3H8c-1.7 0-3-1.3-3-3s1.3-3 3-3h5c1.7 0 3 1.3 3 3zM48.2 80c1.7 0 3 1.3 3 3v5c0 1.7-1.3 3-3 3s-3-1.3-3-3v-5c0-1.7 1.4-3 3-3z"/>',
  'SunOutlinedIcon',
);
`},73388:function(n,e){e.Z=`.bui-svg-icon {
  display: inline-flex;
  flex-shrink: 0;
  user-select: none;
  width: 1em;
  height: 1em;
  background-size: cover;

  &.icon-size-small {
    font-size: 16px;
  }

  &.icon-size-medium {
    font-size: 20px;
  }

  &.icon-size-large {
    font-size: 24px;
  }
}

svg.bui-svg-icon {
  fill: currentcolor;
  transition: fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;
}
`},85783:function(n,e){e.Z=`/* eslint-disable no-console */
import clsx from 'clsx';
import * as React from 'react';
import { cssVarToValue } from '@bifrostui/utils';
import { ISvgIconProps } from '../../SvgIcon.types';
import './SvgIcon.less';

const classes = {
  root: 'bui-svg-icon',
};

function SvgIcon(props: ISvgIconProps, ref) {
  const {
    className,
    children,
    component: Component = 'div',
    color,
    htmlColor,
    size,
    titleAccess,
    viewBox = '0 0 96 96',
    style,
    ...rest
  } = props;

  const colorMap = {
    light: 'var(--bui-color-bg-view)',
    dark: 'var(--bui-color-fg-default)',
    neutral: 'var(--bui-color-fg-subtle)',
    primary: 'var(--bui-color-primary)',
    info: 'var(--bui-color-info)',
    danger: 'var(--bui-color-danger)',
    success: 'var(--bui-color-success)',
    warning: 'var(--bui-color-warning)',
    disabled: 'var(--bui-color-fg-disabled)',
  };

  const svgColor = colorMap[color] || htmlColor || style?.color;

  if (
    Component !== 'svg' &&
    !svgColor &&
    typeof children === 'string' &&
    !/fill/.test(children)
  ) {
    console.warn(
      'Inherit Bui icon color is not available in Miniapp(<div>). You may need to specify one.',
    );
  }

  if (Component === 'svg') {
    if (typeof children === 'string') {
      // \u4F20\u5165string\uFF0Csvg dom\u6A21\u5F0F\uFF0C\u4F7F\u7528dangerouslySetInnerHTML
      return (
        <Component
          ref={ref}
          className={clsx(classes.root, className, {
            [\`icon-size-\${size}\`]: size,
          })}
          aria-hidden={titleAccess ? undefined : true}
          role={titleAccess ? 'img' : undefined}
          focusable="false"
          viewBox={viewBox}
          color={svgColor}
          dangerouslySetInnerHTML={{
            __html: titleAccess
              ? \`<title>\${titleAccess}</title>\${children}\`
              : children,
          }}
          style={style}
          {...rest}
        />
      );
    }
    // \u4F20\u5165ReactNode\uFF0C\u76F4\u63A5\u4E22\u8FDBchildren
    return (
      <Component
        ref={ref}
        className={clsx(classes.root, className, {
          [\`icon-size-\${size}\`]: size,
        })}
        aria-hidden={titleAccess ? undefined : true}
        role={titleAccess ? 'img' : undefined}
        focusable="false"
        viewBox={viewBox}
        color={svgColor || htmlColor}
        style={style}
        {...rest}
      >
        {titleAccess ? <title>{titleAccess}</title> : null}
        {children}
      </Component>
    );
  }
  if (typeof children === 'string') {
    const parsedSvgColor =
      cssVarToValue({
        cssVar: svgColor,
      }) || svgColor;

    // div\u80CC\u666F\u8272\u6A21\u5F0F\uFF0C\u7EC4\u88C5data:image/svg+xml\u585E\u8FDB\u5185\u8054\u6837\u5F0F
    return (
      <Component
        ref={ref}
        className={clsx(classes.root, className, {
          [\`icon-size-\${size}\`]: size,
        })}
        aria-hidden={titleAccess ? undefined : true}
        aria-label={titleAccess}
        role={titleAccess ? 'img' : undefined}
        style={{
          ...style,
          backgroundImage: \`url("data:image/svg+xml,\${encodeURIComponent(
            \`<svg viewBox='\${viewBox}' xmlns='http://www.w3.org/2000/svg' \${
              parsedSvgColor ? \`fill='\${parsedSvgColor}'\` : ''
            }>\${children}</svg>\`,
          )}")\`,
        }}
        {...rest}
      />
    );
  }
  return null;
}

export default React.forwardRef(SvgIcon);
`},83654:function(n,e){e.Z=`export { default } from './SvgIcon';
`},12696:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M73.1 53v1.8h-8.2v3.6c0 1.4-.7 1.6-5.3 1.6 0 0-.2-.4-.3-.9l-.4-1.4H60c1 0 1.6-.1 1.6-.3v-2.7h-9.1V53h20.6zm-18 2.3 3.5 1.1c-.9 1.2-2.3 2.6-3.3 3.5l-2.8-.9c.7-.7 1.9-2.3 2.6-3.7zm12.3 1 2.7-.9.6.7c.8.9 1.7 1.9 2.4 2.9l-3.5 1-.2-.5c-.5-1.1-1.2-2.4-2-3.2zm-13.7-6.1h18.2V52H53.7v-1.8zm4.9-7h-5.4v6.1h19.2v-6.1H67V42h6.1v-2H52.5v2h6.1v1.2zM56.2 45h2.4v2.4h-2.4V45zm5.5 0H64v2.4h-2.4V45zm7.8 2.4H67V45h2.4v2.4zM64 43.1h-2.4v-1.2H64v1.2zM96 53v1.8h-8.2v3.6c0 1.4-.7 1.6-5.3 1.6-.1-.1-.7-2.2-.7-2.2h1.1c1 0 1.6-.1 1.6-.3v-2.7h-9.1V53H96zm-18.1 2.3 3.5 1.1c-.9 1.2-2.3 2.6-3.3 3.5l-2.8-.9c.8-.7 1.9-2.3 2.6-3.7zm12.3 1 2.7-.9.6.7c.9.9 1.8 1.9 2.5 2.9l-3.5 1c-.6-1.2-1.3-2.8-2.3-3.7zm-13.7-6.1h18.2V52H76.5v-1.8zm4.9-7H76v6.1h19.2v-6.1h-5.4V42h6.1v-2H75.3v2h6.1v1.2zM79 45h2.4v2.4H79V45zm5.5 0h2.4v2.4h-2.4V45zm7.8 2.4h-2.4V45h2.4v2.4zm-5.4-4.3h-2.4v-1.2h2.4v1.2zm-46.4-3.9c-.1.4-.3 1-.7 1.6h10.4v17.9c0 1.2-3 1.4-7.9 1.4 0 0-.2-.5-.3-1l-.3-1.2h.4c1.8 0 5.1.2 5.1-.8v-14H38c-.7.7-1.4 1.2-2.1 1.4l-1.2-1.7c1.4-1.2 2.1-2 2.2-3.7h3.6zm-7.6 11.9 2.4 1c-.7 2.5-2.1 5.9-3.4 7.9l-2.7-2.8.3-.3c1.6-1.7 2.6-3.6 3.3-5.5l.1-.3zM40 44c0 .2-.1.5-.3.8h5.7v1.8h-3V49H46v2h-3.6v3.5h1.2v-2.1h2.2v4.3l-9.4-.1v-4.2h2v2.1h1.3V51h-3.6v-2h3.6v-2.4h-1.3c-.6.7-1.4 1.3-2 1.5l-.8-1.2c1.1-.9 1.6-1.6 1.6-2.8H40zm-10.6 3.1 1.7-1.9.7.3c1 .4 2.4 1 3.3 1.6L33.3 50c-1.4-1.2-2.5-2-3.9-2.9zm.3-5.4 1.6-1.8.7.3c1 .4 2.3 1 3.1 1.5l-1.7 2.8c-1.3-1.3-2.4-2-3.7-2.8zM9.8 35c4.2 0 4.9 2.9 7.1 3.5 5.7 1.4 10 6.1 9.7 12.6-.3 6.6-6 10.9-13.3 10.9S.3 57.7 0 51.1c-.3-6.4 3.9-11 9.4-12.5 1.2-.4 1.9-1.9.4-3.6zM2.1 45.8c-.1 0-.3.1-.3.4v.3c0 .4.1.9.1 1.1v.1c0 .1.1.2.2.2.2.1.5.4.7 1.1 0 .3.1.7.2 1.1l.1.3c.2 1 .5 1.8 1 2.4.6 1 1.5 1.5 2.5 1.6h1.9c1.6-.1 2.5-.5 3.1-1.4.8-1.2 1.2-3.2 1.7-3.4.5.1.8 2.1 1.6 3.2l.1.1c.6.9 1.5 1.3 3.1 1.4H20c1-.1 1.9-.6 2.5-1.6.5-.7.8-1.6 1-2.7l.1-.3c.1-.3.1-.5.1-.8.1-.8.4-1 .7-1.1.1 0 .2-.2.2-.2v-.3c0-.3.1-.8.1-1.2 0-.3-.2-.4-.3-.4l-1-.1c-2-.1-5.2-.2-6.9.2l-.3.2c-.7.2-2.1.4-2.9.4-.8 0-2.3-.3-3-.4h-.1c-1.9-.6-6.2-.3-8.1-.2zm4.3 1.4c1.1-.1 2.5.1 3.2.2h.1c1.7.4 2.4 2 .7 4.6-.3.4-.8.8-2 .9H6.9c-1.3-.1-1.9-1.6-2.2-3l-.1-.5v-.2c-.1-.8-.1-1.4.6-1.7.3-.2.7-.3 1.2-.3zm13.9 0c.5 0 .9.1 1.2.3.7.4.7 1 .6 1.7 0 .2-.1.5-.1.7-.3 1.4-.9 2.9-2.2 3h-1.5c-1.2-.1-1.7-.4-2-.9-1.7-2.6-1.1-4.3.7-4.6h.1l.3-.1c.7-.1 1.9-.2 2.9-.1z"/>',
  'TaoPiaoPiaoLogoIcon',
);
`},64381:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M37.7 8C50 8 52 16.7 58.5 18.4c16.7 4.1 29.2 18 28.5 37.3C86.2 75.3 69.5 88 48 88S9.8 75.3 9 55.7c-.7-19 11.5-32.7 27.7-37.1 3.3-1 5.4-5.5 1-10.6zm43.1 32.1c-5.4-.3-18-1-23.7.5-1.7.4-6.6 1.4-9.2 1.4s-7.5-.9-9.2-1.4c-5.7-1.5-18.2-.8-23.7-.5-.1 0-.9.1-.9 1.1 0 .4.1.9.1 1.4l.1.6c.1.8.2 1.6.2 2.1 0 .1.1.6.6.7h.1c.6.3 1.6 1.1 1.9 3.3.1 1 .3 2.1.5 3.2.6 3.2 1.6 5.9 3 8 1.9 2.9 4.5 4.5 7.4 4.7 2.2.1 4 .1 5.6 0 4.6-.3 7.2-1.5 9.1-4.1 2.5-3.5 3.7-10 5.1-10 1.5 0 2.6 6.4 5.1 10 1.9 2.6 4.5 3.8 9.1 4.1 1.6.1 3.4.1 5.6 0 3-.2 5.6-1.8 7.4-4.7 1.4-2.1 2.4-4.8 3-8 .2-1.1.4-2.2.5-3.2.3-2.2 1.3-3 1.9-3.3h.1c.5-.1.6-.6.6-.7 0-.5.1-1.3.2-2.1l.1-.6c0-.5.1-1 .1-1.4.2-1-.6-1.1-.7-1.1zm-53.2 4.1c3.2-.2 7.4.3 9.4.7.1 0 .3.1.4.1 5 1 7.1 6.1 1.9 13.7-.9 1.3-2.2 2.3-5.8 2.5-1.2.1-2.6.1-4.3 0-3.8-.2-5.7-4.7-6.5-8.8-.1-.8-.3-1.5-.4-2.2-.3-2.3-.2-4.1 1.8-5.2.8-.5 2-.7 3.5-.8zm31.3.7c2-.4 6.2-.9 9.4-.7 1.4.1 2.6.3 3.4.8 2 1.1 2.1 2.9 1.8 5.2-.1.7-.2 1.4-.4 2.2-.8 4.2-2.6 8.6-6.5 8.8-1.7.1-3.1.1-4.3 0-3.6-.2-4.9-1.2-5.8-2.5-5.1-7.6-3.1-12.7 1.9-13.7.2 0 .3-.1.5-.1z"/>',
  'TaoTicketsLogoIcon',
);
`},95775:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M58.3 38.3c1.6-7 2.6-12 3.3-15.1C63.1 15.3 59.1 8 51 8c-7.2 0-10.9 3.6-13 10.8v.2c-1.3 5.8-3.3 10.3-5.9 13.6-2.8 3.4-6.9 5.4-11.2 5.5h-2.1c-4.9.1-8.8 4.1-8.8 9.1V77c0 6.1 4.9 11 10.9 11h38.7c7.9 0 15-5 17.7-12.6l8-22.5c2-5.7-.9-12-6.6-14.1-1.2-.4-2.4-.7-3.7-.7H58.3z"/>',
  'ThumbUpFilledIcon',
);
`},96209:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M58.3 38.3c1.6-7 2.6-12 3.3-15.1C63.1 15.3 59.1 8 51 8c-7.2 0-10.9 3.6-13 10.8v.2c-1.3 5.8-3.3 10.3-5.9 13.6-2.8 3.4-6.9 5.4-11.2 5.5h-2.1c-4.9.1-8.8 4.1-8.8 9.1V77c0 6.1 4.9 11 10.9 11h38.7c7.9 0 15-5 17.7-12.6l8-22.5c2-5.7-.9-12-6.6-14.1-1.2-.4-2.4-.7-3.7-.7H58.3zM51 14c3.7 0 5.6 3.4 4.7 8-.7 3.6-2.1 9.8-4.1 18.6-.4 1.9 1 3.7 2.9 3.7H75c.6 0 1.1.1 1.7.3 2.6.9 3.9 3.8 3 6.4l-8 22.5C69.8 78.6 65 82 59.6 82H21c-2.7 0-5-2.2-5-5V47.2c0-1.7 1.3-3 3-3.1h2.1c6.1-.1 11.8-3 15.7-7.7 3.2-4 5.5-9.3 7-15.9 1.4-4.9 3-6.5 7.2-6.5z"/>',
  'ThumbUpOutlinedIcon',
);
`},58927:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M77 13c6.1 0 11 4.9 11 11v14c0 1.7-1.3 3-3 3-3.9 0-7 3.1-7 7s3.1 7 7 7c1.7 0 3 1.3 3 3v14c0 6.1-4.9 11-11 11H19c-6.1 0-11-4.9-11-11V58c0-1.7 1.3-3 3-3 3.9 0 7-3.1 7-7s-3.1-7-7-7c-1.7 0-3-1.3-3-3V24c0-6.1 4.9-11 11-11h58zM60 53H36c-1.7 0-3 1.3-3 3s1.3 3 3 3h24c1.7 0 3-1.3 3-3s-1.3-3-3-3zm0-16H36c-1.7 0-3 1.3-3 3s1.3 3 3 3h24c1.7 0 3-1.3 3-3s-1.3-3-3-3z"/>',
  'TicketFilledIcon',
);
`},93674:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M72 8c6.1 0 11 4.9 11 11v58c0 6.1-4.9 11-11 11H24c-6.1 0-11-4.9-11-11V19c0-6.1 4.9-11 11-11h48zm0 6H24c-2.8 0-5 2.2-5 5v58c0 2.8 2.2 5 5 5h48c2.8 0 5-2.2 5-5V19c0-2.8-2.2-5-5-5zM57 68c1.7 0 3 1.3 3 3s-1.3 3-3 3H39c-1.7 0-3-1.3-3-3s1.3-3 3-3h18zm7-48c3.9 0 7 3.1 7 7v26c0 3.9-3.1 7-7 7H32c-3.9 0-7-3.1-7-7V27c0-3.9 3.1-7 7-7h32zm0 6H32c-.6 0-1 .4-1 1v26c0 .6.4 1 1 1h32c.6 0 1-.4 1-1V27c0-.6-.4-1-1-1z"/>',
  'TicketMachineOutlinedIcon',
);
`},7989:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M60 37c1.7 0 3 1.3 3 3s-1.3 3-3 3H36c-1.7 0-3-1.3-3-3s1.3-3 3-3h24zm0 16c1.7 0 3 1.3 3 3s-1.3 3-3 3H36c-1.7 0-3-1.3-3-3s1.3-3 3-3h24zM11 41c-1.7 0-3-1.3-3-3V24c0-6.1 4.9-11 11-11h58c6.1 0 11 4.9 11 11v14c0 1.7-1.3 3-3 3-3.9 0-7 3.1-7 7s3.1 7 7 7c1.7 0 3 1.3 3 3v14c0 6.1-4.9 11-11 11H19c-6.1 0-11-4.9-11-11V58c0-1.7 1.3-3 3-3 3.9 0 7-3.1 7-7s-3.1-7-7-7zm13 7c0 6.1-4.3 11.3-10 12.7V72c0 2.8 2.2 5 5 5h58c2.8 0 5-2.2 5-5V60.7c-5.7-1.4-10-6.5-10-12.7s4.3-11.3 10-12.7V24c0-2.8-2.2-5-5-5H19c-2.8 0-5 2.2-5 5v11.3c5.7 1.4 10 6.6 10 12.7z"/>',
  'TicketOutlinedIcon',
);
`},44820:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M51 74h9.9c.6 0 1-.4 1-1l-.3-8.8c0-1 .5-2 1.3-2.6C70.4 56.5 75 48.2 75 39c0-14.9-12.1-27-27-27S21 24.1 21 39c0 9.2 4.6 17.6 12.1 22.5.8.5 1.3 1.4 1.3 2.4l.3 9.1c0 .5.5 1 1 1H45V53.7l-7.2-7.6c-1.1-1.2-1.1-3.1.1-4.2 1.2-1.1 3.1-1.1 4.2.1l5.9 6.3 6.8-6.4c1.2-1.1 3.1-1.1 4.2.1 1.1 1.2 1.1 3.1-.1 4.2L51 53.8V74zm30-35c0 10.6-5.1 20.4-13.4 26.5l.2 7.2v.2c0 3.9-3.1 7-7 7h-25c-3.8 0-6.9-3-7-6.8l-.3-7.6C20.1 59.5 15 49.7 15 39 15 20.8 29.8 6 48 6s33 14.8 33 33zM39 90c-1.7 0-3-1.3-3-3s1.3-3 3-3h18c1.7 0 3 1.3 3 3s-1.3 3-3 3H39z"/>',
  'TipsOutlinedIcon',
);
`},29028:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm0 6c-18.8 0-34 15.2-34 34s15.2 34 34 34 34-15.2 34-34-15.2-34-34-34zm2.3 15.1 11.1 11.1c1.1 1.1 1.1 3-.1 4.2-1.2 1.2-3.1 1.2-4.2.1l-6.2-6.2v26.8c0 1.6-1.3 2.9-2.9 2.9s-2.9-1.3-2.9-2.9V38.6l-6.3 6.3c-1.1 1.1-2.9 1.2-4.1.2l-.1-.1c-1.1-1.1-1.1-3 .1-4.2l11.5-11.5c1.1-1.3 3-1.4 4.1-.2z"/>',
  'ToTopOutlinedIcon',
);
`},49044:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M44.6 51h5.9l.8-6h-5.9l-.8 6zM48 8c22.1 0 40 17.9 40 40S70.1 88 48 88c-7.3 0-14.4-2-20.5-5.7-.2-.1-.9-.5-1.9-1.1l-9.8 2.7c-2.2.6-4.3-1.4-3.7-3.7l2.7-9.8c-1-1.8-1.7-2.9-2-3.6C9.6 61.1 8 54.7 8 48 8 25.9 25.9 8 48 8zm8.4 22c-1.6-.2-3.2.9-3.4 2.6l-.8 6.4h-5.9l.7-5.6c.2-1.6-.9-3.2-2.6-3.4-1.6-.2-3.2.9-3.4 2.6l-.8 6.4H33c-1.7 0-3 1.3-3 3s1.3 3 3 3h6.4l-.8 6H33c-1.7 0-3 1.3-3 3s1.3 3 3 3h4.8l-.8 5.6c-.2 1.6.9 3.2 2.6 3.4 1.6.2 3.2-.9 3.4-2.6l.9-6.4h5.9l-.8 5.6c-.2 1.6.9 3.2 2.6 3.4 1.6.2 3.2-.9 3.4-2.6l.9-6.4H63c1.7 0 3-1.3 3-3s-1.3-3-3-3h-6.4l.8-6H63c1.7 0 3-1.3 3-3s-1.3-3-3-3h-4.8l.7-5.6c.3-1.6-.9-3.2-2.5-3.4z"/>',
  'TopicFilledIcon',
);
`},34458:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M44.6 51h5.9l.8-6h-5.9l-.8 6zm-.8 6-.8 6.4c-.2 1.6-1.7 2.8-3.4 2.6-1.6-.2-2.8-1.7-2.6-3.4l.7-5.6H33c-1.7 0-3-1.3-3-3s1.3-3 3-3h5.6l.8-6H33c-1.7 0-3-1.3-3-3s1.3-3 3-3h7.2l.9-6.4c.2-1.6 1.7-2.8 3.4-2.6 1.6.2 2.8 1.7 2.6 3.4l-.9 5.6h5.9l.9-6.4c.2-1.6 1.7-2.8 3.4-2.6 1.6.2 2.8 1.7 2.6 3.4l-.8 5.6H63c1.7 0 3 1.3 3 3s-1.3 3-3 3h-5.6l-.8 6H63c1.7 0 3 1.3 3 3s-1.3 3-3 3h-7.2l-.8 6.4c-.2 1.6-1.7 2.8-3.4 2.6-1.6-.2-2.8-1.7-2.6-3.4l.7-5.6h-5.9zm-29 13.4c-1-1.8-1.7-2.9-2-3.6C9.6 61.1 8 54.7 8 48 8 25.9 25.9 8 48 8s40 17.9 40 40-17.9 40-40 40c-7.3 0-14.4-2-20.5-5.7-.2-.1-.9-.5-1.9-1.1l-9.8 2.7c-2.2.6-4.3-1.4-3.7-3.7l2.7-9.8zm6.1.4-1.6 5.9 5.9-1.6c.8-.2 1.6-.1 2.3.3 1.7 1 2.7 1.6 3 1.8C35.8 80.3 41.8 82 48 82c18.8 0 34-15.2 34-34S66.8 14 48 14 14 29.2 14 48c0 5.7 1.4 11.2 4 16 .3.6 1.2 2.1 2.6 4.4.4.8.5 1.6.3 2.4z"/>',
  'TopicOutlinedIcon',
);
`},84125:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path class="st0" d="m72.9 43.1-7.4-2.7c-.4-.1-.8-.2-1.1-.2-1.9 0-3.4 1.5-3.4 3.4s.9 2.7 2.2 3.1l12.3 4.5c1.7.6 3.7-.3 4.3-2 .1-.4.2-.8.2-1.1 0-8.8-3.1-16.4-9.4-22.6-6.2-6.2-13.8-9.4-22.6-9.4s-16.4 3.1-22.6 9.4c-3 3-5.2 6.3-6.9 10.2-.2.4-.3.9-.3 1.3 0 1.9 1.5 3.4 3.4 3.4s2.6-.8 3.1-2c1.3-3 3.1-5.7 5.4-8C35 25.5 41 23 48 23c7 0 12.9 2.5 17.9 7.4 3.7 3.7 6.1 8 7 12.9Zm-49.8 9.8 7.4 2.7c.4.1.8.2 1.1.2 1.9 0 3.3-1.5 3.3-3.3s-.9-2.7-2.2-3.1l-12.3-4.5c-1.7-.6-3.7.3-4.3 2-.1.4-.2.8-.2 1.1 0 8.8 3.1 16.4 9.4 22.6 6.2 6.2 13.8 9.4 22.6 9.4s16.4-3.1 22.6-9.4c3-3 5.2-6.3 6.9-10.2.2-.4.3-.9.3-1.3 0-1.9-1.5-3.3-3.3-3.3s-2.6.8-3.1 2c-1.3 3-3.1 5.7-5.4 8C61 70.7 55 73.2 48 73.2s-12.9-2.5-17.9-7.4c-3.7-3.7-6.1-8-7-12.9Z"/>',
  'TransformFilledIcon',
);
`},51302:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm20.1 29.9c-1.2-1.2-3.1-1.2-4.2 0L51.1 50.7l-7.7-8.4c-1.2-1.3-3.2-1.3-4.4-.1L27.8 53.9c-1.2 1.2-1.1 3.1.1 4.2 1.2 1.2 3.1 1.1 4.2-.1l9-9.3 7.6 8.3c1.2 1.3 3.1 1.3 4.3.1L68 42c1.3-1.1 1.3-3 .1-4.1z"/>',
  'TrendingCircleFilledIcon',
);
`},3935:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 88C25.9 88 8 70.1 8 48S25.9 8 48 8s40 17.9 40 40-17.9 40-40 40zm0-6c18.8 0 34-15.2 34-34S66.8 14 48 14 14 29.2 14 48s15.2 34 34 34zm.8-24.9-7.6-8.3-9 9.3c-1.2 1.2-3 1.2-4.2.1-1.2-1.2-1.2-3-.1-4.2L39 42.3c1.2-1.2 3.2-1.2 4.4.1l7.7 8.4L63.9 38c1.2-1.2 3.1-1.2 4.2 0 1.2 1.2 1.2 3.1 0 4.2l-15 15.1c-1.2 1.1-3.2 1.1-4.3-.2z"/>',
  'TrendingCircleOutlinedIcon',
);
`},60213:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M17 15c.6 0 1 .4 1 1v16c0 .6-.4 1-1 1s-1-.4-1-1V16c0-.6.4-1 1-1zm14 0c.6 0 1 .4 1 1v16c0 .6-.4 1-1 1s-1-.4-1-1V16c0-.6.4-1 1-1zm-7 0c.6 0 1 .4 1 1v16c0 .6-.4 1-1 1s-1-.4-1-1V16c0-.6.4-1 1-1z"/>',
  'TripleVerticalLineIcon',
);
`},2802:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m27.3 46.8 19.1-26.6c.6-.9 1.9-1.1 2.8-.5.2.1.3.3.5.5l19.1 26.6c.6.9.4 2.1-.5 2.8-.3.2-.7.4-1.2.4H54v26c0 1.1-.9 2-2 2h-8c-1.1 0-2-.9-2-2V50H28.9c-1.1 0-2-.9-2-2 0-.4.1-.8.4-1.2z"/>',
  'UpIcon',
);
`},81715:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M789.939 662.85a42.082 42.082 0 0 1 42.082 42.083v42.685h42.7a42.082 42.082 0 0 1 0 84.165h-42.7v42.783a42.082 42.082 0 0 1-84.164 0v-42.783h-42.784a42.082 42.082 0 0 1 0-84.165h42.784v-42.685a42.082 42.082 0 0 1 42.082-42.082zM574.338 113.342s79.661 0 113.958 71.877l7.954 16.692h1.88c.7 0 87.39.239 148.774 61.623.561.56 61.636 62.029 61.636 148.774V604.23a42.082 42.082 0 1 1-84.164 0V412.307s0-52.294-36.99-89.27c-.421-.42-37.27-36.976-89.256-36.976h-28.434a42.082 42.082 0 0 1-37.986-23.96l-19.372-40.636s-11.446-23.96-37.986-23.96H445.23s-26.554 0-38 23.96l-19.372 40.637a42.082 42.082 0 0 1-37.987 23.959h-28.405c-.028 0-52.308 0-89.27 36.976 0 0-36.977 36.976-36.977 89.27V696.25c0 .561.21 52.49 36.977 89.27 0 0 36.976 36.976 89.27 36.976H603.95a42.082 42.082 0 1 1-.014 84.165H321.48s-87.152 0-148.775-61.623c0 0-61.636-61.636-61.636-148.788V412.307c0-.042.028-87.166 61.636-148.774 0 0 61.623-61.637 148.775-61.637h1.852l7.953-16.692c.239-.477 34.578-71.863 113.945-71.863h129.122zm-64.54 257.571c97.027 0 175.679 78.666 175.679 175.694 0 97.041-78.652 175.693-175.68 175.693-97.027 0-175.692-78.652-175.692-175.693 0-97.028 78.665-175.694 175.693-175.694zm0 84.165a91.543 91.543 0 1 0 0 183.071 91.543 91.543 0 0 0 0-183.071z"/>',
  'UploadPhotoOutlinedIcon',
);
`},18297:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M794.75 662.837a42.082 42.082 0 0 1 42.082 42.082v42.7h42.7a42.082 42.082 0 0 1 0 84.164h-42.7v42.783a42.082 42.082 0 0 1-84.164 0v-42.783h-42.784a42.082 42.082 0 0 1 0-84.165h42.784v-42.7a42.082 42.082 0 0 1 42.082-42.081zm-69.716-531.961c116.217 0 210.411 94.208 210.411 210.41v273.535a42.082 42.082 0 0 1-84.164 0V341.287A126.247 126.247 0 0 0 725.034 215.04H304.212a126.247 126.247 0 0 0-126.246 126.247v336.657a126.247 126.247 0 0 0 126.246 126.247h284.055a42.082 42.082 0 0 1 0 84.164H304.212c-116.203 0-210.41-94.208-210.41-210.41V341.286c0-116.203 94.207-210.411 210.41-210.411h420.822zM484.604 356.38c23.286.898 43.485 12.456 43.836 12.653l101.025 58.326c20.158 11.642 32.642 31.267 32.88 31.631 14.435 22.907 14.59 49.966 14.59 50.611 0 27.213-14.379 50.289-14.59 50.64-12.4 19.666-32.445 31.379-32.88 31.617l-101.025 58.34c-20.298 11.713-43.71 12.625-43.836 12.625-27.157 1.052-50.709-12.387-51.143-12.625-23.735-13.719-36.528-37.972-36.528-37.972-10.955-20.789-10.955-44.299-10.955-44.299V451.29c0-23.313 10.787-43.975 10.941-44.284 12.793-24.267 36.542-37.972 36.542-37.972 23.706-13.691 51.06-12.653 51.143-12.653zm1.754 85.54a10.83 10.83 0 0 0-16.216 9.37v116.637a10.83 10.83 0 0 0 16.216 9.37l33.077-19.09 5.105-2.947 24.66-14.251 5.107-2.946 33.076-19.091a10.83 10.83 0 0 0 0-18.727l-33.076-19.091-5.106-2.946-24.66-14.252-5.106-2.946-33.077-19.09z"/>',
  'UploadVideoOutlinedIcon',
);
`},15072:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M46 8c-8.8 0-16 7.2-16 16s7.2 16 16 16 16-7.2 16-16S54.8 8 46 8zm0 6c5.5 0 10 4.5 10 10s-4.5 10-10 10-10-4.5-10-10 4.5-10 10-10zm0 29c7.1 0 13.9 2.3 19.5 6.4 1.3 1 1.6 2.9.6 4.2-1 1.3-2.9 1.6-4.2.6C57.4 50.8 51.8 49 46 49c-14.9 0-27 12.1-27 27v6l27 .2c1.6 0 2.9 1.3 3 2.8v.2c0 1.7-1.4 3-3 3L16 88c-1.6 0-3-1.4-3-3v-9c0-18.2 14.8-33 33-33zm33.5 11c.8-1.4 2.6-1.8 4-1s2 2.6 1.2 4L68.6 85c-.8 1.4-2.6 1.8-4 1l-12.1-7c-1.4-.8-2-2.6-1.2-4l.1-.1c.8-1.3 2.6-1.6 3.9-.8l9.5 5.5L79.5 54z"/>',
  'UserFollowedOutlinedIcon',
);
`},16250:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M51 15c18.2 0 33 14.8 33 33S69.2 81 51 81H16c-2.2 0-4-1.8-4-4V48c0-18.2 14.8-33 33-33h6zm11.2 16.3c-1.5-.7-3.3 0-4 1.5l-9.9 22.1-10.6-22.2c-.7-1.5-2.5-2.1-4-1.4-1.5.7-2.1 2.5-1.4 4l13.5 28c1.1 2.3 4.4 2.3 5.4-.1l12.5-28c.7-1.5 0-3.3-1.5-3.9z"/>',
  'VerifiedFilledIcon',
);
`},28208:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m68 34.2 9.9-4.9c3.5-1.7 7.7-.3 9.4 3.1.5 1 .7 2 .7 3.1v25.3c0 3.9-3.1 7-7 7-1.1 0-2.2-.3-3.2-.8L68 61.9V66c0 6.1-4.9 11-11 11H19c-6.1 0-11-4.9-11-11V30c0-6.1 4.9-11 11-11h38c6.1 0 11 4.9 11 11v4.2zm0 6.7v14.3l12.5 6.5c.1.1.3.1.5.1.6 0 1-.4 1-1V35.5c0-.2 0-.3-.1-.4-.2-.5-.8-.7-1.3-.4L68 40.9zM62 66V30c0-2.8-2.2-5-5-5H19c-2.8 0-5 2.2-5 5v36c0 2.8 2.2 5 5 5h38c2.8 0 5-2.2 5-5zM27 44c-3.3 0-6-2.7-6-6s2.7-6 6-6 6 2.7 6 6-2.7 6-6 6z"/>',
  'VideoOutlinedIcon',
);
`},23053:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M77 13c6.1 0 11 4.9 11 11v48c0 6.1-4.9 11-11 11H19c-6.1 0-11-4.9-11-11V24c0-6.1 4.9-11 11-11h58zM39.9 37.1c-1.6-.5-3.3.4-3.8 2L34 45.9l-2.1-6.8a3.037 3.037 0 0 0-5.8 1.8l5 16c.9 2.8 4.8 2.8 5.7 0l5-16c.6-1.6-.3-3.3-1.9-3.8zM48 37c-1.7 0-3 1.3-3 3v16c0 1.7 1.3 3 3 3s3-1.3 3-3V40c0-1.7-1.3-3-3-3zm15 0h-6c-1.7 0-3 1.3-3 3v16c0 1.7 1.3 3 3 3s3-1.3 3-3v-5h3c3.9 0 7-3.1 7-7s-3.1-7-7-7zm0 6c.6 0 1 .4 1 1s-.4 1-1 1h-3v-2h3z"/>',
  'VipCardFilledIcon',
);
`},49140:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m46.4 16 .3-.3c.9-.7 2.1-.5 2.8.3L66 36.8c.6.7 1.5 1 2.4.6l16.1-6.9c.4-.2.8-.2 1.2-.1 1.1.2 1.8 1.3 1.6 2.4l-8.9 42.9c-.8 3.7-4 6.4-7.8 6.4h-45c-3.8 0-7.1-2.7-7.8-6.4l-9-42.9c-.1-.4 0-.8.1-1.2.4-1 1.6-1.5 2.6-1.1l16.1 6.9c.8.4 1.8.1 2.4-.6L46.4 16z"/>',
  'VipFilledIcon',
);
`},26223:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m29.2 34.8 15-19c.2-.3.5-.6.8-.8 2.1-1.7 5.2-1.3 6.9.8l15 19 14.4-6.2c.9-.4 1.9-.5 2.9-.3 2.6.5 4.3 3.1 3.8 5.8l-8.4 40.4c-1 4.9-5.3 8.4-10.3 8.4H26.8c-5 0-9.3-3.5-10.3-8.4L8.1 34.1c-.2-1-.1-2 .3-2.9 1.1-2.5 3.9-3.6 6.4-2.6l14.4 6.2zM48 20.7 33.3 39.2c-1.4 1.7-3.7 2.3-5.8 1.5L14.4 35l8 38.3c.4 2.1 2.3 3.6 4.4 3.6h42.4c2.2 0 4-1.5 4.4-3.6l8-38.3-13.2 5.6c-2 .9-4.4.3-5.8-1.5L48 20.7z"/>',
  'VipOutlinedIcon',
);
`},34348:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M65.1 11c.6 1 1 2.2 1 3.4v67.3c0 3.5-2.9 6.4-6.4 6.4-1.2 0-2.4-.3-3.4-1L30.6 70.9H16.9C12 70.9 8 66.9 8 62V34c0-4.9 4-8.9 8.9-8.9h13.6L56.3 9c3-1.9 6.9-1 8.8 2zm11.3 12.5c1.4-.9 3.2-.6 4.2.8 9.9 14.3 9.9 33.1 0 47.4-.9 1.4-2.8 1.7-4.2.8-1.4-.9-1.7-2.8-.8-4.2 8.5-12.3 8.5-28.4 0-40.6-.9-1.4-.6-3.2.8-4.2z"/>',
  'VolumeDownFilledIcon',
);
`},72585:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M47.6 10.1c.3.4.4.8.4 1.3v73.2c0 1.1-.9 2-2 2-.5 0-.9-.2-1.3-.4L19.2 65.6 3.8 60.5c-.8-.3-1.4-1-1.4-1.9V37.4c0-.9.6-1.6 1.4-1.9l15.4-5.1L44.7 9.8c.9-.7 2.2-.5 2.9.3zm37.1 25.2c1.3 1.3 1.4 3.4.2 4.8l-.2.3-7.6 7.6 7.6 7.6c1.4 1.4 1.4 3.7 0 5.1-1.3 1.3-3.4 1.4-4.8.2l-.3-.2-7.6-7.6-7.6 7.6c-1.4 1.4-3.7 1.4-5.1 0-1.3-1.3-1.4-3.4-.2-4.8l.2-.3 7.6-7.6-7.6-7.6c-1.4-1.4-1.4-3.7 0-5.1 1.3-1.3 3.4-1.4 4.8-.2l.3.2 7.6 7.6 7.6-7.6c1.4-1.4 3.7-1.4 5.1 0z"/>',
  'VolumeMuteFilledIcon',
);
`},87812:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m24.1 30.2 20.2-12.5c2.3-1.4 5.4-.7 6.9 1.6.5.8.8 1.7.8 2.6V74c0 2.7-2.2 4.9-5 4.9-.9 0-1.9-.3-2.6-.8L24.1 65.8H15c-3.9 0-7-3.1-7-6.9V37.1c0-3.8 3.1-6.9 7-6.9h9.1zm2.5 5.5c-.5.3-1 .5-1.6.5H15c-.6 0-1 .4-1 1v21.7c0 .5.4 1 1 1h10c.6 0 1.1.2 1.6.5l19.4 12V23.7l-19.4 12zm51.5 12.9 8.1 8.1c1.1 1.1 1.1 2.9 0 4.1-1.1 1.1-2.9 1.1-4.1 0L74 52.7l-8.1 8.1c-1.1 1.1-2.9 1.1-4.1 0s-1.1-2.9 0-4.1l8.1-8.1-8.1-8.1c-1.1-1.1-1.1-2.9 0-4.1s2.9-1.1 4.1 0l8.1 8.1 8.1-8.1c1.1-1.1 2.9-1.1 4.1 0 1.1 1.1 1.1 2.9 0 4.1l-8.1 8.1z"/>',
  'VolumeMuteOutlinedIcon',
);
`},53117:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M47.6 10.1c.3.4.4.8.4 1.3v73.2c0 1.1-.9 2-2 2-.5 0-.9-.2-1.3-.4L19.2 65.6 3.8 60.5c-.8-.3-1.4-1-1.4-1.9V37.4c0-.9.6-1.6 1.4-1.9l15.4-5.1L44.7 9.8c.9-.7 2.2-.5 2.9.3zM78 11.6C85.8 22.1 90 34.7 90 48c0 13.3-4.2 25.9-12 36.3-1.2 1.6-3.4 1.9-5 .8-1.6-1.2-1.9-3.4-.8-5C79 70.9 82.7 59.7 82.7 48c0-11.7-3.7-22.9-10.6-32.1-1.2-1.6-.8-3.9.8-5s4-.9 5.1.7zM63 24.3c5.1 6.8 7.9 15 7.9 23.7S68.1 65 63 71.8c-1.2 1.6-3.5 1.9-5 .7s-1.9-3.5-.7-5c4.2-5.6 6.5-12.3 6.5-19.5 0-7.1-2.3-13.8-6.4-19.4-1.2-1.6-.9-3.8.7-5 1.4-1.2 3.7-.9 4.9.7z"/>',
  'VolumeUpFilledIcon',
);
`},63942:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="m24.1 30.2 20.2-12.5c2.3-1.4 5.4-.7 6.9 1.6.5.8.8 1.7.8 2.6V74c0 2.7-2.2 4.9-5 4.9-.9 0-1.9-.3-2.6-.8L24.1 65.8H15c-3.9 0-7-3.1-7-6.9V37.1c0-3.8 3.1-6.9 7-6.9h9.1zm2.5 5.5c-.5.3-1 .5-1.6.5H15c-.6 0-1 .4-1 1v21.7c0 .5.4 1 1 1h10c.6 0 1.1.2 1.6.5l19.4 12V23.7l-19.4 12zm48.5 42.1c-1.2 1.1-3.1 1.1-4.2-.1-1.2-1.2-1.1-3.1.1-4.2 14.8-14.1 14.8-36.9 0-51-1.2-1.1-1.2-3-.1-4.2 1.2-1.2 3.1-1.2 4.2-.1 17.2 16.5 17.2 43.1 0 59.6zM65.1 66c-1.2 1.1-3.1 1.1-4.2-.1-1.1-1.2-1.1-3.1.1-4.2 8.1-7.6 8.1-19.7 0-27.3-1.2-1.1-1.3-3-.1-4.2 1.1-1.2 3-1.2 4.2-.1 10.5 9.8 10.5 26 0 35.9z"/>',
  'VolumeUpOutlinedIcon',
);
`},54370:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M72 38.4c9.3 3.3 16 12.2 16 22.6 0 4-1 7.9-2.8 11.3-.2.3-.5.8-.9 1.6l1.4 5c.6 2.2-1.4 4.3-3.7 3.7l-5-1.4c-.3.2-.5.3-.6.3-3.8 2.3-8 3.5-12.4 3.5-7.3 0-13.9-3.3-18.3-8.4-1.7.3-3.5.4-5.3.4-5.9 0-11.6-1.6-16.6-4.5-.2-.1-.6-.4-1.3-.7l-7.6 2c-2.2.6-4.3-1.5-3.7-3.7l2-7.4c-.7-1.2-1.2-2.1-1.5-2.6C9.3 55.5 8 50.3 8 45c0-17.7 14.5-32 32.4-32 15 0 27.9 10.1 31.5 24.3.1.4.1.7.1 1.1zm-6.4-1.3C62.1 26.4 52 19 40.4 19 25.8 19 14 30.7 14 45c0 4.3 1.1 8.5 3.1 12.3.3.5 1 1.7 2 3.4.4.7.5 1.6.3 2.3l-1 3.6 3.7-1c.8-.2 1.6-.1 2.3.3 1.3.8 2.1 1.2 2.4 1.4 4.1 2.4 8.7 3.7 13.6 3.7.6 0 1.2 0 1.7-.1-1.4-3-2.2-6.4-2.2-9.9 0-13.3 10.7-24 24-24 .6 0 1.2 0 1.7.1zm12.5 37.2c-.2-.8-.1-1.6.3-2.3.8-1.3 1.2-2.1 1.4-2.5C81.3 66.9 82 64 82 61c0-9.9-8.1-18-18-18s-18 8.1-18 18 8.1 18 18 18c3.3 0 6.5-.9 9.2-2.5.2-.1.8-.5 1.7-1 .7-.4 1.5-.5 2.3-.3l1.2.3-.3-1.2zM31 40c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4zm18 0c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4zm8 19c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3zm14 0c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3z"/>',
  'WeChatOutlinedIcon',
);
`},68127:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M47.6 36.9c.3 0 .5-.1.7-.1 1.5-1.2 4.5-2.7 7.2-3.5C60 31.9 64 32.1 66.6 35c.8.9 1.3 1.8 1.6 2.9.6 2.2.2 3.5-1.1 6.5-1 2.2-1 2.8-.4 3.7.5.6 1 .8 2.1 1 .3 0 .5.1 1.2.1 5.4.3 8 2.5 8 9.2 0 8.1-5.7 14.8-15 19.6-7.4 3.7-16.9 6-24.1 6-8.5 0-16.5-1.7-22.2-5.6C8.8 73 6 64.1 9.5 51.9c2.8-9.7 14.8-23.1 26.2-28 2.5-1.1 5.8-1.3 8.1-.2 3.6 1.8 4.2 5.7 1.9 10.5-.9 1.8-.8 2.1 0 2.4.5.2 1.2.3 1.9.3zm-7.3-5.3c.6-1.2.8-2.1.8-2.5-.6-.2-2-.1-3 .3-9.7 4.1-20.4 16.2-22.8 24.1-2.8 9.8-.9 16 4.8 19.9C24.7 76.5 31.6 78 39 78c6.2 0 14.8-2.1 21.3-5.4C67.8 68.7 72 63.8 72 58.4c0-1.1-.1-2-.3-2.5-.1-.3-.2-.4-.2-.4-.1-.1-.5-.2-1.9-.3-.7 0-1-.1-1.5-.1-2.6-.3-4.6-1.2-6.2-3.3-2.4-3.2-2.1-5.7-.4-9.8.7-1.7.9-2.2.8-2.5 0-.1-.1-.2-.3-.4-.7-.7-2.4-.8-4.9-.1-1.2.4-2.4.9-3.5 1.4-.9.4-1.6.9-1.8 1.1-1.8 1.6-5.7 1.8-8.5.7-3.9-1.6-5.4-5.6-3-10.6zm47.4 8.1c-.3 1.6-1.8 2.8-3.4 2.5s-2.8-1.8-2.5-3.4c.1-.9.2-1.8.2-2.8 0-9.9-8.1-18-18-18h-.8c-1.7.1-3.1-1.2-3.1-2.9S61.3 12 63 12h1c13.3 0 24 10.7 24 24 0 1.2-.1 2.5-.3 3.7zm-9.8-1.4c-.1 1.7-1.6 2.9-3.3 2.7s-2.9-1.6-2.7-3.3V37c0-4.4-3.6-8-8-8-1.7 0-3-1.3-3-3s1.3-3 3-3c7.7 0 14 6.3 14 14 .1.4.1.8 0 1.3z"/>',
  'WeiBoOutlinedIcon',
);
`},68428:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M86.9 27.6c1.3 1 1.5 2.9.5 4.2s-2.9 1.5-4.2.5C73.2 24.4 60.9 20 48 20c-12.9 0-25.2 4.4-35.1 12.3-1.3 1-3.2.8-4.2-.5s-.8-3.2.5-4.2C20.1 18.9 33.7 14 48 14c14.3 0 27.9 4.9 38.9 13.6zm-22.1 28c1.3 1 1.6 2.9.6 4.2s-2.9 1.6-4.2.6C57.4 57.6 52.8 56 48 56c-4.8 0-9.4 1.6-13.2 4.4-1.3 1-3.2.7-4.2-.6s-.7-3.2.6-4.2C36 52 41.9 50 48 50c6.1 0 12 2 16.8 5.6zm12-14c1.3 1 1.6 2.9.6 4.2s-2.9 1.6-4.2.6C66 41 57.2 38 48 38s-18 3-25.2 8.4c-1.3 1-3.2.7-4.2-.6s-.7-3.2.6-4.2C27.4 35.4 37.5 32 48 32s20.6 3.4 28.8 9.6zM48 80c-3.3 0-6-2.7-6-6s2.7-6 6-6 6 2.7 6 6-2.7 6-6 6z"/>',
  'WifiOutlinedIcon',
);
`},62887:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm0 6c-18.8 0-34 15.2-34 34s15.2 34 34 34 34-15.2 34-34-15.2-34-34-34zm-6.7 10.6 7.4 5.6c1.3 1 1.6 2.9.6 4.2-1 1.3-2.9 1.6-4.2.6l-2.5-1.9v3.7c3.6.3 6.4 3.3 6.4 7v8.4c0 3.7-2.8 6.7-6.4 7v3.7L45 61c1.3-1 3.2-.7 4.2.6 1 1.3.7 3.2-.6 4.2l-7.4 5.6c-2 1.5-4.8.1-4.8-2.4v-9.8c-3.6-.3-6.4-3.3-6.4-7v-8.4c0-3.7 2.8-6.7 6.4-7V27c0-2.5 2.9-3.9 4.9-2.4zm9.9 13.6c0-2.5 2.8-3.9 4.8-2.4l12.8 9.8a3 3 0 0 1 0 4.8L56 60.2c-2 1.5-4.8.1-4.8-2.4V38.2zm-9.3 4.6H37c-.6 0-1 .4-1 1v8.4c0 .6.4 1 1 1h4.9c.6 0 1-.4 1-1v-8.4c0-.6-.5-1-1-1zm15.3 1.5v7.5L62 48l-4.8-3.7z"/>',
  'XiaMiCircleOutlinedIcon',
);
`},20704:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M48 8c22.1 0 40 17.9 40 40S70.1 88 48 88 8 70.1 8 48 25.9 8 48 8zm0 6c-18.8 0-34 15.2-34 34s15.2 34 34 34 34-15.2 34-34-15.2-34-34-34zm17.2 47.2h.1c.4 0 .7.4.7.8v3.8c-.1 1.8-1.5 3.2-3.2 3.3h-.4c-1.7-.1-3.1-1.5-3.2-3.3V62c0-.4.4-.7.7-.8h.2c.4 0 .7.4.7.8v3.7c.1.8.7 1.5 1.5 1.6h.2c.8-.1 1.5-.7 1.5-1.6v-3.6c.3-.5.7-.9 1.2-.9zm-14.8 0h.1c.4 0 .7.4.7.8v3.8c-.1 1.8-1.5 3.2-3.2 3.3h-.4c-1.7-.1-3.1-1.5-3.2-3.3V62c0-.4.4-.7.7-.8h.2c.4 0 .7.4.7.8v3.7c.1.8.7 1.5 1.5 1.6h.2c.8-.1 1.5-.7 1.5-1.6v-3.6c.3-.5.7-.9 1.2-.9zm-19.5 0h.1c.1 0 .3.1.4.2l.1.1 2.2 2.2 2.2-2.2.1-.1c.3-.2.7-.2 1 0l.1.1.1.1c.2.3.2.7 0 1l-.2.1-2.5 2.6v3c0 .4-.4.7-.7.8h-.2c-.4 0-.7-.4-.7-.8v-3l-2.5-2.6-.1-.1c-.3-.2-.3-.4-.3-.7v-.2c.1-.2.3-.4.6-.5h.3zm9.7 0h.2c1.7.1 3.1 1.5 3.2 3.3v1.3c-.1 1.8-1.5 3.2-3.2 3.3h-.4c-1.7-.1-3.1-1.5-3.2-3.3v-1.1c0-2 1.5-3.5 3.4-3.5zm12.3 0h.1c.4 0 .7.4.7.8v6.3c0 .4-.4.7-.7.8h-.2c-.4 0-.7-.4-.7-.8v-6.2c0-.5.4-.9.8-.9zm4.9 0h.1c.2 0 .3.1.5.2l.1.1.1.1c.2.3.1.7-.1 1l-.1.1-2.4 2.4 2.4 2.4.1.1.1.1v.2c.1.3 0 .6-.1.8l-.1.1-.1.1c-.2.2-.5.2-.8.1h-.2l-.1-.1-.1-.1-2.6-2.8-.1-.1c-.4-.5-.4-1.1 0-1.6l.1-.1 2.7-2.7c.2-.2.4-.3.6-.3zm-17.2 1.7h-.1c-.8.1-1.5.7-1.5 1.6v1c0 .9.7 1.7 1.6 1.7h.2c.8-.1 1.5-.7 1.5-1.6v-1.1c-.1-.9-.8-1.6-1.7-1.6zm4.6-35.2.2.1 12.8 7.5c5.2 3.1 5.3 10.6.2 13.8l-.2.1-.5-.2.5.3-12.8 7.5c-2.8 1.7-6.5.7-8.1-2.2-1.6-2.8-.7-6.4 2-8.1l.2-.1 5.3-3.1 10.4 4.3-8.9-5.2-6.9-4.1c-2.8-1.7-3.8-5.4-2.2-8.3 1.7-2.8 5.2-3.8 8-2.3z"/>',
  'YouKuVipCircleOutlinedIcon',
);
`},82120:function(n,e){e.Z=`// Automatically generated by cli tools, please do not modify this file directly
import createSvgIcon from '../utils/createSvgIcon';

export default createSvgIcon(
  '<path d="M75 10c6 0 10.8 4.8 11 10.7V75c0 6-4.8 10.8-10.7 11H21c-6 0-10.8-4.8-11-10.7V21c0-6 4.8-10.8 10.7-11H75zm0 6H21c-2.7 0-4.9 2.1-5 4.8V75c0 2.7 2.1 4.9 4.8 5H75c2.7 0 4.9-2.1 5-4.8V21c0-2.7-2.1-4.9-4.8-5H75zm-8.6 33.4c1.7 0 3 1.3 3 3s-1.3 3-3 3h-3l10.7 10.7c1.2 1.2 1.2 3.1 0 4.2-1.2 1.2-3.1 1.2-4.2 0L59.4 59.9v2.5c0 1.6-1.2 2.9-2.8 3h-.2c-1.7 0-3-1.3-3-3v-10c0-1.7 1.3-3 3-3h10zM28.6 25.3 39 35.8v-2.5c0-1.6 1.2-2.9 2.8-3h.2c1.7 0 3 1.3 3 3v10c0 1.7-1.3 3-3 3H32c-1.7 0-3-1.3-3-3s1.3-3 3-3h3L24.3 29.6c-1.2-1.2-1.2-3.1 0-4.2s3.1-1.2 4.3-.1z"/>',
  'ZoomInOutlinedIcon',
);
`},22026:function(n,e){e.Z=`export { default as AccessTimeCircleFilledIcon } from './AccessTimeCircleFilled';
export { default as AccessTimeCircleFilledBoldIcon } from './AccessTimeCircleFilledBold';
export { default as AccessTimeCircleOutlinedIcon } from './AccessTimeCircleOutlined';
export { default as AddIcon } from './Add';
export { default as AddCircleFilledIcon } from './AddCircleFilled';
export { default as AddCircleFilledBoldIcon } from './AddCircleFilledBold';
export { default as AddCircleOutlinedIcon } from './AddCircleOutlined';
export { default as AddCircleOutlinedBoldIcon } from './AddCircleOutlinedBold';
export { default as AddCouponOutlinedIcon } from './AddCouponOutlined';
export { default as AddLargeIcon } from './AddLarge';
export { default as AlarmOutlinedIcon } from './AlarmOutlined';
export { default as AlertCircleFilledIcon } from './AlertCircleFilled';
export { default as AlertCircleFilledBoldIcon } from './AlertCircleFilledBold';
export { default as AlertCircleOutlinedIcon } from './AlertCircleOutlined';
export { default as AliFishOutlinedIcon } from './AliFishOutlined';
export { default as AliSweetOutlinedIcon } from './AliSweetOutlined';
export { default as AliWangWangFilledIcon } from './AliWangWangFilled';
export { default as AliWangWangOutlinedIcon } from './AliWangWangOutlined';
export { default as AlignCenterFilledIcon } from './AlignCenterFilled';
export { default as AlignLeftFilledIcon } from './AlignLeftFilled';
export { default as AlignRightFilledIcon } from './AlignRightFilled';
export { default as ArrowBackwardIcon } from './ArrowBackward';
export { default as ArrowBackwardLargeIcon } from './ArrowBackwardLarge';
export { default as ArrowDownwardIcon } from './ArrowDownward';
export { default as ArrowDownwardLargeIcon } from './ArrowDownwardLarge';
export { default as ArrowForwardIcon } from './ArrowForward';
export { default as ArrowForwardLargeIcon } from './ArrowForwardLarge';
export { default as ArrowUpCircleOutlinedIcon } from './ArrowUpCircleOutlined';
export { default as ArrowUpwardIcon } from './ArrowUpward';
export { default as ArrowUpwardLargeIcon } from './ArrowUpwardLarge';
export { default as AssessmentOutlinedIcon } from './AssessmentOutlined';
export { default as AssignmentOutlinedIcon } from './AssignmentOutlined';
export { default as BabyOutlinedIcon } from './BabyOutlined';
export { default as BankCardFilledIcon } from './BankCardFilled';
export { default as BankCardOutlinedIcon } from './BankCardOutlined';
export { default as BlockCircleFilledIcon } from './BlockCircleFilled';
export { default as BlockCircleOutlinedIcon } from './BlockCircleOutlined';
export { default as BlockCircleOutlinedBoldIcon } from './BlockCircleOutlinedBold';
export { default as BlockCircleOutlinedThinIcon } from './BlockCircleOutlinedThin';
export { default as BogoOutlinedIcon } from './BogoOutlined';
export { default as BoltFilledIcon } from './BoltFilled';
export { default as BoltOutlinedIcon } from './BoltOutlined';
export { default as BuildingOutlinedIcon } from './BuildingOutlined';
export { default as CalendarCancelOutlinedIcon } from './CalendarCancelOutlined';
export { default as CalendarInvisibleOutlinedIcon } from './CalendarInvisibleOutlined';
export { default as CalendarOutlinedIcon } from './CalendarOutlined';
export { default as CalendarVisibleOutlinedIcon } from './CalendarVisibleOutlined';
export { default as CameraFilledIcon } from './CameraFilled';
export { default as CameraOutlinedIcon } from './CameraOutlined';
export { default as CardPackageOutlinedIcon } from './CardPackageOutlined';
export { default as CaretDownIcon } from './CaretDown';
export { default as CaretLeftIcon } from './CaretLeft';
export { default as CaretRightIcon } from './CaretRight';
export { default as CaretUpIcon } from './CaretUp';
export { default as ChatFilledIcon } from './ChatFilled';
export { default as ChatOutlinedIcon } from './ChatOutlined';
export { default as CheerOutlinedIcon } from './CheerOutlined';
export { default as CinemaCardOutlinedIcon } from './CinemaCardOutlined';
export { default as CinemaFilledIcon } from './CinemaFilled';
export { default as CinemaOutlinedIcon } from './CinemaOutlined';
export { default as CircleOutlinedIcon } from './CircleOutlined';
export { default as ClockOutlinedIcon } from './ClockOutlined';
export { default as CloseIcon } from './Close';
export { default as CloseLargeIcon } from './CloseLarge';
export { default as CloudBBOutlinedIcon } from './CloudBBOutlined';
export { default as CloudDownloadOutlinedIcon } from './CloudDownloadOutlined';
export { default as CloudUploadOutlinedIcon } from './CloudUploadOutlined';
export { default as CodeOutlinedIcon } from './CodeOutlined';
export { default as CopyOutlinedIcon } from './CopyOutlined';
export { default as CouponFilledIcon } from './CouponFilled';
export { default as CouponOutlinedIcon } from './CouponOutlined';
export { default as DateOutlinedIcon } from './DateOutlined';
export { default as DeleteOutlinedIcon } from './DeleteOutlined';
export { default as DiscussOutlinedIcon } from './DiscussOutlined';
export { default as DoubleArrowDownTwoToneIcon } from './DoubleArrowDownTwoTone';
export { default as DoubleArrowLeftTwoToneIcon } from './DoubleArrowLeftTwoTone';
export { default as DoubleArrowRightTwoToneIcon } from './DoubleArrowRightTwoTone';
export { default as DoubleArrowUpTwoToneIcon } from './DoubleArrowUpTwoTone';
export { default as DoubleCircleOutlinedIcon } from './DoubleCircleOutlined';
export { default as DownIcon } from './Down';
export { default as DrinkFilledIcon } from './DrinkFilled';
export { default as DrinkOutlinedIcon } from './DrinkOutlined';
export { default as EditFilledIcon } from './EditFilled';
export { default as EditOutlinedIcon } from './EditOutlined';
export { default as EggOutlinedIcon } from './EggOutlined';
export { default as ErrorCircleFilledIcon } from './ErrorCircleFilled';
export { default as ErrorCircleFilledBoldIcon } from './ErrorCircleFilledBold';
export { default as ErrorCircleOutlinedIcon } from './ErrorCircleOutlined';
export { default as ExperimentOutlinedIcon } from './ExperimentOutlined';
export { default as ExploreCircleFilledIcon } from './ExploreCircleFilled';
export { default as ExploreCircleOutlinedIcon } from './ExploreCircleOutlined';
export { default as EyeClosedFilledIcon } from './EyeClosedFilled';
export { default as EyeFilledIcon } from './EyeFilled';
export { default as EyeOutlinedIcon } from './EyeOutlined';
export { default as FemaleOutlinedIcon } from './FemaleOutlined';
export { default as FilmSheetIcon } from './FilmSheet';
export { default as FilterOutlinedIcon } from './FilterOutlined';
export { default as FingerprintOutlinedIcon } from './FingerprintOutlined';
export { default as FireFilledIcon } from './FireFilled';
export { default as FlashlightOnOutlinedIcon } from './FlashlightOnOutlined';
export { default as FlashlightOutlinedIcon } from './FlashlightOutlined';
export { default as FlipOutlinedIcon } from './FlipOutlined';
export { default as FollowOutlinedIcon } from './FollowOutlined';
export { default as FullScreenOutlinedIcon } from './FullScreenOutlined';
export { default as GetTicketsFilledIcon } from './GetTicketsFilled';
export { default as GetTicketsOutlinedIcon } from './GetTicketsOutlined';
export { default as GiftCardOutlinedIcon } from './GiftCardOutlined';
export { default as GiftFilledIcon } from './GiftFilled';
export { default as GiftOutlinedIcon } from './GiftOutlined';
export { default as GlassesOutlinedIcon } from './GlassesOutlined';
export { default as GppGoodFilledIcon } from './GppGoodFilled';
export { default as GppGoodOutlinedIcon } from './GppGoodOutlined';
export { default as GridViewOutlinedIcon } from './GridViewOutlined';
export { default as GripperBarHorizontalIcon } from './GripperBarHorizontal';
export { default as GripperBarVerticalIcon } from './GripperBarVertical';
export { default as HashOutlinedIcon } from './HashOutlined';
export { default as HeartAddOutlinedIcon } from './HeartAddOutlined';
export { default as HeartAddOutlinedBoldIcon } from './HeartAddOutlinedBold';
export { default as HeartBrokenIcon } from './HeartBroken';
export { default as HeartFilledIcon } from './HeartFilled';
export { default as HeartMarkedOutlinedIcon } from './HeartMarkedOutlined';
export { default as HeartOutlinedIcon } from './HeartOutlined';
export { default as HelpCircleFilledIcon } from './HelpCircleFilled';
export { default as HelpCircleOutlinedIcon } from './HelpCircleOutlined';
export { default as HistoryOutlinedIcon } from './HistoryOutlined';
export { default as HomeIcon } from './Home';
export { default as HomeFilledIcon } from './HomeFilled';
export { default as HomeOutlinedIcon } from './HomeOutlined';
export { default as HourglassOutlinedIcon } from './HourglassOutlined';
export { default as InboxFilledIcon } from './InboxFilled';
export { default as InboxFilledBoldIcon } from './InboxFilledBold';
export { default as LightVipOutlinedIcon } from './LightVipOutlined';
export { default as LinkOutlinedIcon } from './LinkOutlined';
export { default as ListOutlinedIcon } from './ListOutlined';
export { default as LoadingThreeQuartersOutlinedIcon } from './LoadingThreeQuartersOutlined';
export { default as LocationFilledIcon } from './LocationFilled';
export { default as LocationOutlinedIcon } from './LocationOutlined';
export { default as LuckyMoneyOutlinedIcon } from './LuckyMoneyOutlined';
export { default as MaiSuiLeftIcon } from './MaiSuiLeft';
export { default as MaiSuiRightIcon } from './MaiSuiRight';
export { default as MailOutlinedIcon } from './MailOutlined';
export { default as MaleOutlinedIcon } from './MaleOutlined';
export { default as MapFilledIcon } from './MapFilled';
export { default as MapOutlinedIcon } from './MapOutlined';
export { default as MessageOutlinedIcon } from './MessageOutlined';
export { default as MicOutlinedIcon } from './MicOutlined';
export { default as MiniContractOutlinedIcon } from './MiniContractOutlined';
export { default as MinusIcon } from './Minus';
export { default as MobileFilledIcon } from './MobileFilled';
export { default as MobileOutlinedIcon } from './MobileOutlined';
export { default as MomentsOutlinedIcon } from './MomentsOutlined';
export { default as MoonOutlinedIcon } from './MoonOutlined';
export { default as MoreIcon } from './More';
export { default as MoreOutlinedIcon } from './MoreOutlined';
export { default as MoreVerticalOutlinedIcon } from './MoreVerticalOutlined';
export { default as MovieAppointmentOutlinedIcon } from './MovieAppointmentOutlined';
export { default as MovieFilledIcon } from './MovieFilled';
export { default as MovieOutlinedIcon } from './MovieOutlined';
export { default as NearMeIcon } from './NearMe';
export { default as NextFilledIcon } from './NextFilled';
export { default as NoteOutlinedIcon } from './NoteOutlined';
export { default as NoticeOutlinedIcon } from './NoticeOutlined';
export { default as OrderOutlinedIcon } from './OrderOutlined';
export { default as OrdersOutlinedIcon } from './OrdersOutlined';
export { default as PageEditOutlinedIcon } from './PageEditOutlined';
export { default as PaperOutlinedIcon } from './PaperOutlined';
export { default as PasswordOutlinedIcon } from './PasswordOutlined';
export { default as PhoneFilledIcon } from './PhoneFilled';
export { default as PhoneOutlinedIcon } from './PhoneOutlined';
export { default as PictureOutlinedIcon } from './PictureOutlined';
export { default as PlayCircleOutlinedIcon } from './PlayCircleOutlined';
export { default as PlayCircleOutlinedBoldIcon } from './PlayCircleOutlinedBold';
export { default as PreferentialEventFilledIcon } from './PreferentialEventFilled';
export { default as PublicWelfareOutlinedIcon } from './PublicWelfareOutlined';
export { default as QAFilledIcon } from './QAFilled';
export { default as QRCodeOutlinedIcon } from './QRCodeOutlined';
export { default as QuoteEndIcon } from './QuoteEnd';
export { default as QuoteStartIcon } from './QuoteStart';
export { default as RMBCircleOutlinedIcon } from './RMBCircleOutlined';
export { default as RMBRefundOutlinedIcon } from './RMBRefundOutlined';
export { default as RadioCheckedFilledIcon } from './RadioCheckedFilled';
export { default as RankingOutlinedIcon } from './RankingOutlined';
export { default as RefreshOutlinedIcon } from './RefreshOutlined';
export { default as ReportOutlinedIcon } from './ReportOutlined';
export { default as SaveOutlinedIcon } from './SaveOutlined';
export { default as ScanOutlinedIcon } from './ScanOutlined';
export { default as ScheduleIcon } from './Schedule';
export { default as SearchGapOutlinedIcon } from './SearchGapOutlined';
export { default as SearchOutlinedIcon } from './SearchOutlined';
export { default as SearchOutlinedBoldIcon } from './SearchOutlinedBold';
export { default as SettingsOutlinedIcon } from './SettingsOutlined';
export { default as SevenDayCalendarIcon } from './SevenDayCalendar';
export { default as ShareIcon } from './Share';
export { default as ShoppingCartOutlinedIcon } from './ShoppingCartOutlined';
export { default as ShowFilledIcon } from './ShowFilled';
export { default as ShowOutlinedIcon } from './ShowOutlined';
export { default as SiffHomeIcon } from './SiffHome';
export { default as SmileFilledIcon } from './SmileFilled';
export { default as SmileOutlinedIcon } from './SmileOutlined';
export { default as SortIcon } from './Sort';
export { default as StarCircleOutlinedIcon } from './StarCircleOutlined';
export { default as StarFilledIcon } from './StarFilled';
export { default as StarFilledSharpIcon } from './StarFilledSharp';
export { default as StarOutlinedIcon } from './StarOutlined';
export { default as StarRoundedFilledIcon } from './StarRoundedFilled';
export { default as StoreIcon } from './Store';
export { default as StoreFilledIcon } from './StoreFilled';
export { default as SuccessCircleFilledIcon } from './SuccessCircleFilled';
export { default as SuccessCircleFilledBoldIcon } from './SuccessCircleFilledBold';
export { default as SuccessCircleOutlinedIcon } from './SuccessCircleOutlined';
export { default as SuccessFilledIcon } from './SuccessFilled';
export { default as SuccessFilledBoldIcon } from './SuccessFilledBold';
export { default as SunOutlinedIcon } from './SunOutlined';
export { default as TaoPiaoPiaoLogoIcon } from './TaoPiaoPiaoLogo';
export { default as TaoTicketsLogoIcon } from './TaoTicketsLogo';
export { default as ThumbUpFilledIcon } from './ThumbUpFilled';
export { default as ThumbUpOutlinedIcon } from './ThumbUpOutlined';
export { default as TicketFilledIcon } from './TicketFilled';
export { default as TicketMachineOutlinedIcon } from './TicketMachineOutlined';
export { default as TicketOutlinedIcon } from './TicketOutlined';
export { default as TipsOutlinedIcon } from './TipsOutlined';
export { default as ToTopOutlinedIcon } from './ToTopOutlined';
export { default as TopicFilledIcon } from './TopicFilled';
export { default as TopicOutlinedIcon } from './TopicOutlined';
export { default as TransformFilledIcon } from './TransformFilled';
export { default as TrendingCircleFilledIcon } from './TrendingCircleFilled';
export { default as TrendingCircleOutlinedIcon } from './TrendingCircleOutlined';
export { default as TripleVerticalLineIcon } from './TripleVerticalLine';
export { default as UpIcon } from './Up';
export { default as UploadPhotoOutlinedIcon } from './UploadPhotoOutlined';
export { default as UploadVideoOutlinedIcon } from './UploadVideoOutlined';
export { default as UserFollowedOutlinedIcon } from './UserFollowedOutlined';
export { default as VerifiedFilledIcon } from './VerifiedFilled';
export { default as VideoOutlinedIcon } from './VideoOutlined';
export { default as VipCardFilledIcon } from './VipCardFilled';
export { default as VipFilledIcon } from './VipFilled';
export { default as VipOutlinedIcon } from './VipOutlined';
export { default as VolumeDownFilledIcon } from './VolumeDownFilled';
export { default as VolumeMuteFilledIcon } from './VolumeMuteFilled';
export { default as VolumeMuteOutlinedIcon } from './VolumeMuteOutlined';
export { default as VolumeUpFilledIcon } from './VolumeUpFilled';
export { default as VolumeUpOutlinedIcon } from './VolumeUpOutlined';
export { default as WeChatOutlinedIcon } from './WeChatOutlined';
export { default as WeiBoOutlinedIcon } from './WeiBoOutlined';
export { default as WifiOutlinedIcon } from './WifiOutlined';
export { default as XiaMiCircleOutlinedIcon } from './XiaMiCircleOutlined';
export { default as YouKuVipCircleOutlinedIcon } from './YouKuVipCircleOutlined';
export { default as ZoomInOutlinedIcon } from './ZoomInOutlined';
`},27845:function(n,e){e.Z=`.icon-container {
  display: flex;
  color: #2e333e;
  font-size: 15px;
  width: 100%;

  .bui-radio-group {
    width: 80px;
    flex: 0 0 auto;
    margin-right: 12px;
  }

  .icon-panel {
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
  }

  .bui-input-wrapper {
    width: 70%;
    background: var(--bui-color-bg-default);
    margin-bottom: 9px;
  }
}

.icon-container-hint {
  font-size: 13px;
  color: var(--bui-color-success);
  padding: 0 12px 9px;
}

.icon-container-content {
  overflow: auto;
}

.icon-container-modal {
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-content {
  display: flex;
  flex-direction: column;
  padding: 10px 20px;
  align-items: center;
  border-radius: 10px;
  background-color: var(--bui-color-bg-view);
}

.modal-content div:first-child {
  font-weight: bolder;
  font-size: 20px;
}

.modal-content div:nth-child(n + 2) {
  user-select: all;
}

.modal-content div:nth-child(n + 2)::selection {
  background-color: rgba(0, 0, 0, 0.2);
}

.icon-item {
  width: 128px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--bui-color-fg-default);
  background: var(--bui-color-bg-default);
  flex-direction: column;
  border-radius: 6px;
  margin: 5px;
  padding: 9px;
  cursor: pointer;
}

.icon-name {
  font-size: 10px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding: 5px 3px;
  text-align: center;
  width: 100%;
  color: var(--bui-color-fg-default);
}
`},98835:function(n,e){e.Z=`import React, { useEffect, useState } from 'react';
import { Input, Modal, Radio, RadioGroup } from '@bifrostui/react';
import * as iconComponents from '../components';
import './index.less';

const allIconsMap = {};
const allIcons = Object.keys(iconComponents)
  .sort()
  .map((importName) => {
    let theme;
    if (importName.indexOf('Outlined') !== -1) {
      theme = 'Outlined';
    } else {
      theme = 'Filled';
    }

    const name = importName.replace(/(Outlined|Filled|)$/, '');
    const icon = {
      importName,
      name,
      theme,
      Component: iconComponents[importName],
    };
    allIconsMap[importName] = icon;
    return icon;
  });

const IconDemo = () => {
  const [search, setSearch] = useState('');
  const [theme, setTheme] = useState('');
  const [icons, setIcons] = useState(allIcons);
  const [open, setOpen] = useState(false);
  const [currentIcon, setCurrentIcon] = useState(null);

  useEffect(() => {
    setIcons(
      allIcons.filter((item) => {
        const category = theme?.toLowerCase() || '';
        const componentName = item.importName?.toLowerCase() || '';

        if (category === 'all') {
          return item;
        }

        if (
          category === 'others' &&
          componentName.indexOf('filled') === -1 &&
          componentName.indexOf('outlined') === -1
        ) {
          return item;
        }

        if (componentName.indexOf(category) !== -1) {
          return item;
        }
        return false;
      }),
    );
  }, [theme]);

  useEffect(() => {
    setIcons(
      allIcons.filter((item) => {
        if (
          item.importName?.toLowerCase().indexOf(search.toLowerCase()) !== -1
        ) {
          return item;
        }
        return false;
      }),
    );
  }, [search]);

  return (
    <div className="icon-container">
      <RadioGroup
        value={theme}
        onChange={(_, data) => {
          setTheme(data.value);
        }}
      >
        <Radio value="All">All</Radio>
        <Radio value="Filled">Filled</Radio>
        <Radio value="Outlined">Outlined</Radio>
        <Radio value="Others">Others</Radio>
      </RadioGroup>
      <div className="icon-panel">
        <Input
          placeholder="Search icons"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
        />
        {search ? (
          <div className="icon-container-hint">
            {icons.length} matching results
          </div>
        ) : null}
        <div className="icon-container-content">
          {icons.map((icon) => {
            return (
              <div
                className="icon-item"
                key={icon.importName}
                title={icon.importName}
                onClick={() => {
                  setCurrentIcon(icon);
                  setOpen(true);
                }}
              >
                <icon.Component size="large" />
                <div className="icon-name">{icon.importName}</div>
              </div>
            );
          })}
        </div>
      </div>
      <Modal
        className="icon-container-modal"
        open={open}
        onClose={() => {
          setOpen(false);
          setCurrentIcon(null);
        }}
      >
        <div className="modal-content">
          <div> {currentIcon?.importName}</div>
          <div>
            import {\`{ \${currentIcon?.importName} }\`} from
            &apos;@bifrostui/icons&apos;;
          </div>
          {currentIcon ? (
            <currentIcon.Component style={{ fontSize: '100px' }} />
          ) : null}
        </div>
      </Modal>
    </div>
  );
};

export default IconDemo;
`},83762:function(n,e){e.Z=`import { isMini } from '@bifrostui/utils';
import * as React from 'react';
import SvgIcon from '../components/SvgIcon';

export default function createSvgIcon(
  path: React.ReactNode | string,
  displayName: string,
): typeof SvgIcon {
  const Component = (props, ref) => (
    <SvgIcon ref={ref} component={isMini ? 'div' : 'svg'} {...props}>
      {path}
    </SvgIcon>
  );

  Component.displayName = \`\${displayName}Icon\`;

  // @ts-ignore internal component
  return React.memo(React.forwardRef(Component));
}
`}}]);
