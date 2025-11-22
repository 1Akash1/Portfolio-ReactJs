import React from 'react'
import styles from './Skill.module.css'
import Skillcard from '../../skillcard/Skillcard'
const Skill = () => {
  return (
    <div id='skills' className={styles.Skill}>
        <h1 className={styles.Header}>Skills</h1>
         <div className={styles.SkillList}>
            <div className={styles.CardLayout}>
              <Skillcard percent={"90%"} header="HTML" imgLink="https://cdn-icons-png.flaticon.com/128/3291/3291670.png"/>
            </div>
            <div className={styles.CardLayout}>
              <Skillcard percent={"60%"} header="CSS" imgLink="https://cdn-icons-png.flaticon.com/128/732/732190.png"/>
            </div>
            <div className={styles.CardLayout}>
              <Skillcard percent={"80%"} header="JavaScript" imgLink="https://cdn-icons-png.flaticon.com/128/5968/5968292.png"/>
            </div>
            <div className={styles.CardLayout}>
              <Skillcard percent={"95%"} header="ReactJS" imgLink="https://cdn-icons-png.flaticon.com/128/875/875209.png"/>
            </div>
            <div className={styles.CardLayout}>
              <Skillcard percent={"92%"} header="Django" imgLink="https://cdn.iconscout.com/icon/free/png-512/free-django-icon-svg-download-png-282754.png?f=webp&w=512"/>
            </div>

         </div>
    </div>
  )
}

export default Skill