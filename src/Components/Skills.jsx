import Skill from "./Skill";
import {skills} from '../data.js'
export default function Skills() {

  return (
    <div className="skills">
        {
            skills.map((skill)=>{
              return(
                <>
             <Skill SkillsObj = {skill}/>
             {
               console.log(skill)
             }
             </>
              )
            })
        }
    </div>
  );
}
