import { AnimatePresence, motion } from 'motion/react'
import { Button, Card, Divider, Space, Input, Switch } from 'antd'
import { useReactive, useEventListener } from 'ahooks'
import style from './style.less'



const NumberChar = (props) => {
    const { char } = props

    const charlist = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0, ',', '.']

    const offsetIndex = charlist.findIndex(item => `${item}` === `${char}`)

    return <motion.div className='charList'
        animate={{
            y: `-${offsetIndex * (100 / charlist.length)}%`
        }}
        transition={{
            type: 'spring',
            duration: 0.65,
        }}
    >
        {
            charlist.map(item => {
                return <div key={item}>
                    {item}
                </div>
            })
        }
    </motion.div >
}



const AnimNumber = (props) => {

    const { preFix, subFix, number, fontSize } = props

    const fontSizeStyle = fontSize ? { style: { fontSize, lineHeight: `${fontSize}px`, height: fontSize } } : {}

    return <div className={style.chartWarpper}  {...fontSizeStyle} >
        <AnimatePresence mode='popLayout'>
            {
                preFix && <motion.div
                    layout
                    className={style.chartItem}
                    {...fontSizeStyle}
                    initial={{ x: -30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -30, opacity: 0 }}
                >{preFix}
                </motion.div>
            }

            {
                `${number}`.split('').map((item, index, list) => {
                    return <motion.div
                        layout
                        className={style.chartItem}
                        {...fontSizeStyle}
                        key={list.length - index}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}

                    >
                        <NumberChar char={item} />
                    </motion.div>
                })
            }

            {
                subFix && <motion.div
                    layout
                    className={style.chartItem}
                    {...fontSizeStyle}
                    key={`preFix`}
                    initial={{ x: 30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 30, opacity: 0 }}
                >
                    {subFix}
                </motion.div>
            }
        </AnimatePresence>
    </div>
}

const Anim = () => {

    const state = useReactive({ tabKey: '1', tabList: [], col: 3, tgNumber: 456, show$: true })


    const onRemove = (id) => {
        state.tabList = state.tabList.filter(item => {
            return id !== item.id
        })
    }
    


    return <div>

        <Space>
            <Button onClick={() => {
                state.tabList = [{ id: + new Date() }, ...state.tabList]
            }} >
                ADD
            </Button>

            <Button onClick={() => {
                state.tabList = []
                const rawList = []
                for (let i = 0; i < 8; i++) {
                    rawList.push({
                        id: `${i}_12`
                    })
                }

                setTimeout(() => {
                    state.tabList = rawList
                }, 400)
            }} >
                ADD MUTIPLE
            </Button>

            <Button onClick={() => {
                state.tabList = [...state.tabList].sort(() => {
                    return Math.random() - Math.random()
                })
            }} >
                调整顺序
            </Button>

            <Button onClick={() => {
                state.col = 3
            }} >
                COL3
            </Button>
            <Button onClick={() => {
                state.col = 4
            }} >
                COL4
            </Button>
        </Space>
        <Divider />

        <Card
            title={<>
                <Input style={{ width: 200 }} value={state.tgNumber} onChange={(e) => { state.tgNumber = e.target.value }} />
                <Switch checked={state.show$} onChange={(newCheck) => { state.show$ = newCheck }} />
                <Button onClick={() => { state.tgNumber = 99 }}>99</Button>
                <Button onClick={() => { state.tgNumber = 199 }}>199</Button>
                <Button onClick={() => { state.tgNumber = 267 }}>267</Button>
                <Button onClick={() => { state.tgNumber = 1111 }}>1111</Button>
            </>}
        >

            <AnimNumber preFix={'$'} subFix={'%'} fontSize={23} number={state.tgNumber} />
        </Card>
        <section style={{ display: 'flex', flexDirection: "row", gap: 12 }} >
            <AnimatePresence mode='popLayout' >
                {
                    state.tabList.map(item => {

                        return <motion.div
                            layout
                            className={style.shadowBox}
                            onClick={() => { onRemove(item.id) }}
                            key={`${item.id}_ANIM`}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}

                        >

                        </motion.div>
                    })
                }


            </AnimatePresence>
        </section>
    </div >

}


export default Anim