import "./CSS/LeftBar.css";
import { LiaHomeSolid } from "react-icons/lia";
import {
  SiYoutubeshorts,
  SiYoutubekids,
  SiYoutubegaming,
  SiYoutube,
} from "react-icons/si";
import { CgProfile } from "react-icons/cg";
import { PiMusicNoteLight } from "react-icons/pi";
import { IoMdApps } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";
import { MdOutlineHistory } from "react-icons/md";

const LeftBar = () => {
  return (
    <section className="Youtube_list_wrapper">
      <article className="Youtube_list_holder">
        <article className="youtube_list_up">
          <div className="first_list">
            <LiaHomeSolid />
            <span>Home</span>
          </div>
          <div className="first_list">
            <SiYoutubeshorts />
            <span>shorts</span>
          </div>
          <div className="first_list">
            <SiYoutubeshorts />
            <span>subscription</span>
          </div>
          <div className="first_list">
            <CgProfile />
            <span>You</span>
          </div>
          <div className="first_list">
            <MdOutlineHistory />
            <span>History</span>
          </div>
        </article>
        <hr />
        <div className="youtube_middle_list"></div>
        <article className="youtube_list_down">
          <div className="second_list">
            <h2>Explore</h2>
          </div>
          <div className="second_list">
            <PiMusicNoteLight />
            <p>Music</p>
          </div>
          <div className="second_list">
            <SiYoutubegaming />
            <p>Gaming</p>
          </div>
          <div className="second_list">
            <IoMdApps />
            <p>Playables</p>
          </div>
          <div className="second_list">
            <CgProfile />
            <p>Memberships</p>
          </div>
          <div className="second_list">
            <IoIosArrowUp />
            <p>show less</p>
          </div>
        </article>
        <article className="youyube_list_up_bottom">
          <h2>More From YouTube</h2>
          <div className="third_list">
            <SiYoutube className="icon" />
            <p>YouTube Premium</p>
          </div>
          <div className="third_list">
            <SiYoutube className="icon" />
            <p>YouTube Music</p>
          </div>
          <div className="third_list">
            <SiYoutubekids className="icon" />
            <p>YouTube kids</p>
          </div>
        </article>
        <div className="Youtube_report">
          <SiYoutubeshorts />
          <p>Report history</p>
        </div>
        <div className="Youtube_list_footer">
          <p>
            About Press Copyright
            <br />
            Contact us Creator
            <br />
            sAdvertiseDevelopers
          </p>
          <p>
            TermsPrivacy
            <br />
            Policy & Safety
            <br />
            How YouTube works
            <br />
            Test new features
            <br />
          </p>
          <span>© 2026 Google LLC</span>
        </div>
      </article>
    </section>
  );
};

export default LeftBar;
