import "./CSS/YouTube.css";
import CardHolder from "./CardHolder";
import CardSection from "./CardSection";
import LeftBar from "./LeftBar";
import { SiYoutubeshorts } from "react-icons/si";
import { HiDotsVertical } from "react-icons/hi";
import { FaYoutube } from "react-icons/fa";
import { RxHamburgerMenu } from "react-icons/rx";
import { LuPlus } from "react-icons/lu";
import { GoBell } from "react-icons/go";
import { MdOutlineKeyboardVoice } from "react-icons/md";
import { FiSearch } from "react-icons/fi";

const YouTube = () => {
  return (
    <section className="YouTube">
      <header className="header_holder">
        <article className="header_wrapper">
          <div className="logo">
            <RxHamburgerMenu />
            <span>
              <FaYoutube className="red" />
              YouTube
            </span>
          </div>
          <div className="search">
            <div className="holder">
              <input type="search" placeholder="shorts" className="input" />
              <div className="search_icon">
                <FiSearch />
              </div>
            </div>
            <div className="voice">
              <MdOutlineKeyboardVoice />
            </div>
          </div>
          <div className="mail">
            <div className="create">
              <LuPlus />
              create
            </div>
            <GoBell className="bell" />
            <div className="dmail">R</div>
          </div>
        </article>
      </header>
      <LeftBar />
      <article className="right_side">
        <div className="button_holder">
          <div className="button_wrapper">
            <button>All</button>
            <button>Nollywood</button>
            <button>Eren Yeager</button>
            <button>six flying dragons</button>
            <button>Music</button>
            <button>Mixes</button>
            <button>Gaming</button>
            <button>Pop-Music</button>
            <button>contemporary</button>
            <button>Recently added</button>
            <button>Watched</button>
            <button>New to you</button>
            <button>Videos</button>
          </div>
        </div>
        <div className="components">
          <article className="card_wrapper">
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcEO6EtxwV91HF2BU0WzrR79CaqU7ltnPF3yuMDbtzRw&s=10"
              }
              img={
                "data:image/jpeg;base64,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"
              }
              h5={
                "Aang vs. Ozai (Final Battle) 🔥 | Full Scene | Avatar: The Last Airbender"
              }
              span={"Avatar legends"}
              spann={"93M  6yr ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnh_ITmzQi3BUQ_eQXHCGjFxvFxxVfB02BF_lzmg12ig&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGjVW6WkFSPs2gR3mpUSVy6r4O-q03RJtPUT0HTF9BNg&s"
              }
              h5={
                "A LITTLE OFF PLAN- UZOR ARUKWE, BOLAJI OGUNMOLA, EMEMUFOT, NAS. LATEST.."
              }
              span={"BOLAJI OGUMOLA TV"}
              spann={"4M 5d ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-GlkNM8cqaD_eujlv70ao0KYmCiFx-aWmiuiezytSVA&s=10"
              }
              img={
                "data:image/png;base64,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"
              }
              h5={
                "The Avengers' Rematch Against Thanos | Watch Avengers: Endgame (2019) on TNT"
              }
              span={"TNT"}
              spann={"10M 7mo ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRZYQu0QVtGJC8uGXQdTZ2ICkVi6X4d9_-PesREtlyqQ&s"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFqE06K7k1XNloeim7H9fKenOltdCzW5BsetrECuGwrQ&s=10"
              }
              h5={
                "Marley attacks Paradis Island - Eren vs Reiner | Attack on Titan (S4E17) 4 minutes, 6 seconds"
              }
              span={"Sheyzou"}
              spann={" 2.3M 4y ago "}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc8nrj24_JdaulQGPxM8YczoaXqZJsG8QBK2N2F0Sghw&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeGBBwIVziFLCpqPN4ifO_7t_EvdshGH32Abj841Vnmw&s=10"
              }
              h5={"The Complete Price Action Course (4+ Hours)"}
              span={"Jeafx"}
              spann={"220k 5d ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5zll_RV0sXXhZIXVl-zdSFY2kjigC_noL8iNP_--jfw&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxRcqNWYtBUnAs1YaDCuk5tV2bZqHbKPLzCEY5r1XkCQ&s=10"
              }
              h5={"Madara vs Naruto 6th path and Sasuke 4k hd"}
              span={"anime"}
              spann={"297k 2mo ago"}
            />
            <section className="horizontal">
              <div className="shorts">
                <div className="left">
                  <SiYoutubeshorts className="style" />
                  <span>Shorts</span>
                </div>
                <div className="right">
                  <HiDotsVertical />
                </div>
              </div>
              <article className="wrapperh">
                <CardSection
                  image={
                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQC_3nx_iAVeBbkPtsbE0V-j7U6wIdYmVGY9Ya4k1zc8Q&s=10"
                  }
                  details={"He Shocked Himself ☠️🔥 | The uncanny...."}
                  views={"2.5M views"}
                />
                <CardSection
                  image={
                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFLkhF0rwa8v4L17rRDwzQUgDa7G1mGt20WfZbDytSPw&s=10"
                  }
                  details={"Drawing Supply & Demand Zones"}
                  views={"518k views"}
                />
                <CardSection
                  image={
                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREnUp7Z5y9lPLw8U6VNSuq9ru3GKs1MEUTziGbbp7LqQ&s=10"
                  }
                  details={"Love can't be expressed..."}
                  views={"984k views"}
                />
                <CardSection
                  image={
                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcST3EmNcpSoJWe742L9BEzT0faUCunFwckBh3-Xb9ihYg&s=10"
                  }
                  details={"The Most Incredible Animal Moments Ever…"}
                  views={"7.3M views"}
                />
                <CardSection
                  image={
                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNUZqOaD7yCxbHQLtMCnAEsvlhXqZ-NrBY8wKxmQNLrw&s=10"
                  }
                  details={"SASUKE RENNIGAN POWERS ARE INSANE"}
                  views={"12M views"}
                />
              </article>
            </section>
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvkOFrZ4lJcz_lihjI3hfmlJFblNyk2ZFUB4Nc5L9y9Q&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzTQIIKseolDbBFrorPT3pL_4zAGEzPhUetiR2POfBtQ&s=10"
              }
              h5={
                "Get clear skin, good hair, and energy that lasts with Supramult Active Teenz."
              }
              span={"supramalt Daily"}
              spann={"sponsored"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBLEQAj4u8rRx4m1_DPPHbazDlixrIg_FwWlUghK83Ww&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9Y8FrylvYumvdTMWOQ4ZMg94oBl5aBCPQR42B_GeA2A&s=10"
              }
              h5={
                "The Originals 5x08 Elijah remembers everything about Hayley and his family 4 minutes, 41 seconds"
              }
              span={"The originals Oz"}
              spann={"2.2M 8y ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJuRrmbY4S7weW48Rd8qj63WMBrsqloIBSzgFVHqQabg&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_PaQd7MetH_XPedQ70XDdvzHZoZpCTJBWkQDi1AtwFA&s=10"
              }
              h5={
                "HEAVY RAIN CAMPING ⛈️ GIANT LIVING ROOM WITH LAND ROVER DEFENDER"
              }
              span={"FISH13"}
              spann={"68M 2mo ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgwuVeXCuXW1LE4NueEHT3t1HlIwkODfv6ScDUzaCSaw&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQYUXQ2iFnolbUktYj87oBno3GeGx17q-PXi5xSReElQ&s=10"
              }
              h5={
                "🔥 Jinwoo vs Architect FULL FIGHT | Jinwoo Awakens His True Power! 🔥 [4K/60FPS] #sololevelingarise 33 minutes"
              }
              span={"Hunter TV"}
              spann={"15.4M 5mo ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm2Z_-U72dMS_SkcDwj9RIiuYJ9BQVQqn2SZ-XTNoZVQ&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQixj--Qx5ylAN77dfx3YM9OEhJlNzS-w-ew8FlYvmrQw&s=10"
              }
              h5={
                "IN LOVE WITH A FOOD SELLER - JOHN EKANEM , MERCY ISOYIP 2026 EXCLUSIVE NOLLYWOOD MOVIE 1 hour, 49 minutes"
              }
              span={"TEMPLE TV"}
              spann={"6.3M 1mo ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiW-khCfee0DJKUL-iVgedZbqGGDFd1c1fEnAXWPMx-Q&s=10"
              }
              img={""}
              h5={
                "《BEST》 Six Flying Dragons 육룡이 나르샤｜변요한, 분노의 곡산검법 연마 “더 강해질 수 있다” EP37 20160208"
              }
              span={"SBS Drama"}
              spann={"873k 10y ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrwNL2JTf2h6UnmYKNVlc_ijOql_aYs_oOg0EBp6w0HA&s"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvpKgn2qqW1Gpj1-dCSM6EYoNzVHizxL2xBjtVLfUiPw&s=10"
              }
              h5={"Rusted Railway Track Forged into a Beautiful KATANA"}
              span={"Random Hands"}
              spann={"83M 5y ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOozwFy8Fi0PtBBF6vb5ewKiDtaUp9gc_9RGgk-B46Mw&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcinoXwkj-7M9iQUuZRxGEKQU3ZXxqspudVjzftD7pmA&s"
              }
              h5={"GOJO vs SUKUNA | Jujutsu Kaisen: AI Anime"}
              span={"HBear37"}
              spann={"421k 8mo ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHP-V__p2T1lR6IoTnzfPXhXW7H5n8WO_wXObtxeis7Q&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrW2vOAnz3XmNDbtW00vTtPtDsd32XWjixlhq5ggObPA&s=10"
              }
              h5={"Levi Vs Beast Titan Cinematic Short | Attack on Titan"}
              span={"Diego Woods"}
              spann={"5.3M 1y ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6kF79rtKkXW931_U81Ehxvte1tiWO9lit2EYT4efpwA&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlK8hitQU6WO_fekaQKPsAhF6eogFnw-yhXOw1hj7dEg&s=10"
              }
              h5={"Sasuke vs Kinshiki | Boruto: Naruto Next Generations"}
              span={"Crunchyroll"}
              spann={"20M 8y ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTNdK_ofR5jJxbpSbAAcxdbEf7QaEwFniZlpURDROWNQ&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvrz7lAElqs_2CgfhQ21Idwyu9iRiJmh8RJVItmDKoSQ&s=10"
              }
              h5={
                "How To Get Curly Hair in 5 Minutes | Black Men and Women | 2025"
              }
              span={"King Brill"}
              spann={"7.4M 5y ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ5lNmiM07PE0AY3xjDNGsGqFufHwwS7As1PVE0WqvuQ&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdtn4ds-T2DOzN5ZEUTY12bIrQK3yDi_8II7NAKtxTGQ&s"
              }
              h5={
                "Ariana Grande - we can't be friends (wait for your love) (official music video) 4 minutes, 44 seconds"
              }
              span={"Ariana Grande"}
              spann={"399M 2y ago"}
            />
            <section className="horizontal">
              <div className="shorts">
                <div className="left">
                  <SiYoutubeshorts className="style" />
                  <span>Shorts</span>
                </div>
                <div className="right">
                  <HiDotsVertical />
                </div>
              </div>
              <article className="wrapperh">
                <CardSection
                  image={
                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkPFMjOj_5KbNB2cHQ7sZtLAGmPiDIYTM1A6dqOtV1tA&s=10"
                  }
                  details={"THE NEW MOST POWERFUL AVATAR"}
                  views={"1.1M views"}
                />
                <CardSection
                  image={
                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUzKiI808A9Slz8GrLK1LHgNLnuydVInn2DVXiKI5hXA&s=10"
                  }
                  details={"WE ALL HAVE THAT ONE FRIEND"}
                  views={"15M views"}
                />
                <CardSection
                  image={
                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIfRM1pcdOjQTbKSL_VTl7eVIw5Cbe4jhiqU0I8P5urA&s=10"
                  }
                  details={"SHE'S SO FLEXIBLE"}
                  views={"6M views"}
                />
                <CardSection
                  image={
                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_eqhATZTYJXx6SN-wXwsft2ywOx4SXjma3QnNG1CAuw&s=10"
                  }
                  details={"NUETELLA JAR CHOCOLATE"}
                  views={"10M views"}
                />
                <CardSection
                  image={
                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwFb4NS6j8zVfrhYQz3bLv4aEh6EmHkXwYbRE3cukN2A&s=10"
                  }
                  details={"FUNNY WATERMELON PRANKS"}
                  views={"12M views"}
                />
              </article>
            </section>
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4Op_izw7G0AdUis5jpq9H1cybfxL0YOY19coewVA05A&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQu3R5wjhBhYFNYgl-Q58nqGjUYgAohyN2026egxgcJNw&s=10"
              }
              h5={
                "Jon Snow & Daenerys Targaryen Meet for the First Time | Game of Thrones | HBO"
              }
              span={"HBO"}
              spann={"14M 5y ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKldo6EgjsUVEykkXhDSJs6Wojc1-VpdJhKp3Wp3ra3Q&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOupaCSuWkdvQtPERcyXfclT05yMFcPCXn4H-IZM1zFA&s=10"
              }
              h5={
                "The Moment Gaara and Rock Lee Barely Survived and Defeated Kimimaro Together"
              }
              span={"Real shinobi"}
              spann={"631k 5mo ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_AFz45nDauCLzpiyRzbmNF8ei_LnGccXznuPHRF6Q1A&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhGG4QnX4_cH26r7yeOvVvuMEZhJDq1ps79tHi5v0BxQ&s"
              }
              h5={
                "Mix - Backstreet Boys - Shape Of My Heart (Official HD Video)"
              }
              span={"Backstreet Boys"}
              spann={"more playlist"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT_aXNHo5ONNWc6ZrkiNo-Cxfl7osPCm6ZtrZKdMNj8Q&s"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTw6PjxpuLY6V9v1ft82LHpUGif4YdR3SEJRX6Xs8veg&s=10"
              }
              h5={
                "PARENTS BY ACCIDENT | TIMINI EGBUSON, MIWA OLORUNFEMI | 2026 Latest Nigerian..."
              }
              span={"Chinedu TV"}
              spann={"638K 9h ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMIgM2DjzTf9n0M_5Zb8SdEuEGtynArjDsZX-PDAh16A&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXjvhn71dY15pWS22EM373U3287leR-QGbM0dsse1Yrw&s=10"
              }
              h5={"Avatar Wan vs. Vaatu 🔥 Full Scene | The Legend of Korra"}
              span={"Avatar legends"}
              spann={"2.7M 5y ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGZuFaNn4hvToB6m3pyHzRw5RvbyPV6La1gkmYirZaKA&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGY4uJHuMaD5U6Cpwmg_g5Y879TAfdXgqDeQW6h9E7Cw&s=10"
              }
              h5={"Jumong and Kingdom of the Winds - Memories of Love(eng sub)"}
              span={"kimchi501"}
              spann={"1.1M 13y ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQceeMrwBdpoL1G5vOTashVEDT4Akrj5EU9MJKtmKhvOQ&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn7EPPhwmFH7Q-T90VkPyJ5mOu0ldxaOaNMyrWovIRxw&s=10"
              }
              h5={
                "JUJUTSU KAISEN season 4 part 2. Gojo vs Sukuna. | Full Animation: Lady gaga Judas |"
              }
              span={"NES_BANANA"}
              spann={"948k 4m ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjSOITENtlClkFbNIMUYTvLo5kw0hrAIpdvGH1Q0FDvA&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOBwVBLcu7AjLU5usjCPGj-5waG8MT7h9OXVG6CJhbAA&s=10"
              }
              h5={
                "WATCH: Bae U Invites Dangote to YouTube’s Biggest Show: “It’s Time We Had You!”"
              }
              span={"RNN TV"}
              spann={"611k 10d ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQh3HEbNkstCvumt4Lz9ITqoziLqv4GlObf1RSBEmqJKQ&s=10"
              }
              img={"https://i.ytimg.com/vi/SWoZLEy6g6A/hqdefault.jpg"}
              h5={
                "CRAZY CHURCH GIRLS - UCHE MONTANA, RUTH KADIRI, SONIA UCHE, BAM BAM 2026 NOLLYWOOD MOVIE 2 hours"
              }
              span={"TEMPLE TV"}
              spann={"2.7M 13d ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfH4uLUMbCUozEnJefMd8h1eKCh2jFbn70cbQbjTX_Dw&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeGBBwIVziFLCpqPN4ifO_7t_EvdshGH32Abj841Vnmw&s=10"
              }
              h5={"ULTIMATE Supply and Demand Masterclass (Beginner to Pro)"}
              span={"Jeafx"}
              spann={"940k 4y ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFmJ-2c7YgAcWYpK6xqZ8yru0GZx5k59NtCHyHme6GEQ&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ069GOKTQZgW1c-b373IS6O_fkpp_1h0sNMXvQbMwzdQ&s=10"
              }
              h5={
                "[Six Flying Dragons] The final duel between Gil Tae-mi and Lee Bang-ji that everyone says has ins... 8 minutes, 43 seconds"
              }
              span={"SBS TV"}
              spann={"1.9M 4y ago"}
            />
            <CardHolder
              video={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBRRszhuq7tAqnA5whvcQXhb1RL5k7PdwkAUQ1b1Y1IQ&s=10"
              }
              img={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7FCAGGcXOG52_GMQsLAXjjtRMYDC7nOLN8twMKt5mVg&s"
              }
              h5={
                "Riddick Becomes the New Lord Marshal (Vin Diesel) (Full Scene) | The Chronicles of Riddick 9 minutes, 18 seconds"
              }
              span={"Popcorn picks"}
              spann={"2M 2mo ago"}
            />
          </article>
        </div>
      </article>
    </section>
  );
};

export default YouTube;
