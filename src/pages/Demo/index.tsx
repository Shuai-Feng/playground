import React from 'react'
import './style.less'
import { Button } from 'antd'
import { motion, AnimatePresence } from 'motion/react'
import { useReactive } from 'ahooks';


const DocsPage = () => {

  const state = useReactive({ show: false })

  return (
    <div className='warpper'>
      <Button onClick={() => {
        state.show = !state.show
      }}>展示</Button>
      <p style={{ display: 'flex', justifyContent: "center" }}>

        <AnimatePresence mode='popLayout' initial={false} >
          {state.show && <motion.section className='picWarpper'
            initial={{ opacity: 0, scale: 0.55 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.25 }}
            whileTap={{ scale: 0.8 }}
          ></motion.section>}
        </AnimatePresence>

      </p>
    </div>
  );
};

export default DocsPage;
