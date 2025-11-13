import Profile from "./Profile"
import Tasks from "./Tasks";

import profileImg from '../assets/images/profile.png';
import workImg from '../assets/images/work.svg'
import playImg from '../assets/images/play.svg'
import studyImg from '../assets/images/study.svg'
import exerciseImg from '../assets/images/exercise.svg'
import socialImg from '../assets/images/social.svg'
import selfCareImg from '../assets/images/self_care.svg'

const Content = () => {
    return (
        <div className="flex xl:items-center justify-center min-h-screen bg-[#0E1323] py-20 xl:py-0">
            <div className="flex flex-col gap-6 xl:flex xl:flex-row xl:gap-[30px] xl:h-[518px] xl:w-[1110px]">

                <Profile name="Jeremy Robson" profileImg={profileImg} />

                <div className="flex flex-col gap-6 xl:flex-row xl:gap-[30px] flex-wrap">
                    <Tasks workImg={workImg} task="Work" hrs="32" lastWeekHrs="36" />
                    <Tasks workImg={playImg} task="Play" hrs="10" lastWeekHrs="8" />
                    <Tasks workImg={studyImg} task="Study" hrs="4" lastWeekHrs="7" />
                    <Tasks workImg={exerciseImg} task="Exercise" hrs="4" lastWeekHrs="5" />
                    <Tasks workImg={socialImg} task="Social" hrs="5" lastWeekHrs="10" />
                    <Tasks workImg={selfCareImg} task="Self Care" hrs="2" lastWeekHrs="2" />
                </div>
            </div>
        </div>
    )
}

export default Content