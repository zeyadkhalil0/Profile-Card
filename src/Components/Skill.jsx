export default function Skill({SkillsObj}) {
   const emoji = [
    "💪🏻",
    "👍",
    "👶🏻"
  ]
  return (
    <div className="skill" style={{backgroundColor : SkillsObj.color}} >
      <span>{SkillsObj.skill}</span>
      <span>{SkillsObj.level === "advanced" ? emoji[0] : SkillsObj.level === "intermediate" ? emoji[1] : emoji[2]}</span>
    </div>
  )
}
