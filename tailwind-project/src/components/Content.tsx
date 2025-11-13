import Profile from "./Profile"
import Tasks from "./Tasks";

import profileImg from '../assets/images/profile.png';
import workImg from '../assets/images/work.png'

const Content = () => {
    return (
        <div className="flex gap-[30px]">
            <Profile name="Jeremy Robson" profileImg={profileImg} />
            <div className="flex gap-[30px] flex-1 flex-wrap">
                <Tasks workImg={workImg} task="Work" hrs="32" lastWeekHrs="36" />
                <Tasks workImg={workImg} task="Work" hrs="32" lastWeekHrs="36" />
                <Tasks workImg={workImg} task="Work" hrs="32" lastWeekHrs="36" />
                <Tasks workImg={workImg} task="Work" hrs="32" lastWeekHrs="36" />
                <Tasks workImg={workImg} task="Work" hrs="32" lastWeekHrs="36" />
                <Tasks workImg={workImg} task="Work" hrs="32" lastWeekHrs="36" />
            </div>
        </div>
    )
}

export default Content