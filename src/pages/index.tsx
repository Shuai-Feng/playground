import { useReactive } from 'ahooks';
import yayJpg from '../assets/yay.jpg';
import { AnimatePresence, motion } from 'motion/react'
import { Button, Card } from 'antd'
import style from './style.less'

export default function HomePage() {


  const state = useReactive({
    leftList: [{ id: "0001=11", text: '001' },
    { id: "0001=22", text: '002' },
    { id: "0001=33", text: '003' },
    { id: "0002=342", text: '004' },
    { id: "0002=352", text: '005' },
    { id: "0002=362", text: '006' }
    ],
    selectedId: '0001=11'
  })

  /**
   * 
  */
  const itemMoveLeft = (item) => {
    // state.rightList = state.rightList.filter(_item => _item.id !== item.id)
    // state.leftList.push(item)
    state.selectedId = item.id
  }


  /**
   * 
  */
  const itemMoveRight = (item) => {
    // state.leftList = state.leftList.filter(_item => _item.id !== item.id)
    state.selectedId = item.id

    // state.rightList.push(item)
  }

  return (
    <motion.div layout >

      <Card className={style.listWarpper} >
        {
          state.leftList.map(item => {
            return <motion.div initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.4,
                scale: { type: "spring", visualDuration: 0.4, bounce: 0.5 },
              }} layoutId={item.id} key={item.id}
              className={style.cardItem}
            >
              <Button onClick={() => {
                itemMoveRight(item)
              }}>  {item.text}  </Button>

              {state.selectedId === item.id ? <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={style.border}
                layoutId='icon' key={'icon'}
              ></motion.div> : null}
            </motion.div>
          })
        }
      </Card>


    </motion.div  >
  );
}
