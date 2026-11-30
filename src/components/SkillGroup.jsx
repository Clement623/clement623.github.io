import styles from "./SkillGroup.module.css"

function SkillGroup({title, skills, couleur}) {
    return (
        <div className={styles.corps} style={{backgroundColor: couleur}}>
            <h4>{title}</h4>
            <ul className={styles.menu}>
                {skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                ))}
            </ul>
        </div>
    )
}

export default SkillGroup