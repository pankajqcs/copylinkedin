import FacebookPreview from "./Preview/FacebookPreview";
import InstagramPreview from "./Preview/InstagramPreview";
import LinkedinPreview from "./Preview/LinkedinPreview";
import XPreview from "./Preview/XPreview";

const PostPreview = ({features}) => {

    const {activeSocialButton, postCaption, setShowText, showText, postImages, postVideos, fileType, selectedSocial} = features;

    return (
        <>
            {/* Linkedin Preview */}
            {(selectedSocial.includes('linkedin') && activeSocialButton === 1) ? 
                <LinkedinPreview data={{postCaption, setShowText, showText, postImages, postVideos, fileType}}/> 
                : activeSocialButton === 1 && <div className="post w-[94%] min-h-[10rem] bg-[#ffffff] rounded-[3px] flex justify-center items-center" >
                    <p className="message font-bold text-[.8rem] text-[#d5d5d5]">No linkedin account selected.</p>
                </div>
            }

            {/* Instagram Preview */}
            {(selectedSocial.includes('instagram')  && activeSocialButton === 2) ?
                <InstagramPreview data={{postCaption, setShowText, showText, postImages, postVideos, fileType}}/>
                : activeSocialButton === 2 && <div className="post w-[94%] min-h-[10rem] bg-[#ffffff] rounded-[3px] flex justify-center items-center" >
                    <p className="message font-bold text-[.8rem] text-[#d5d5d5]">No instagram account selected.</p>
                </div>
            }

            {/* Facebook Preview */}
            {(selectedSocial.includes('facebook') && activeSocialButton === 3) ?
                <FacebookPreview data={{postCaption, setShowText, showText, postImages, postVideos, fileType}}/>
                : activeSocialButton === 3 && <div className="post w-[94%] min-h-[10rem] bg-[#ffffff] rounded-[3px] flex justify-center items-center" >
                    <p className="message font-bold text-[.8rem] text-[#d5d5d5]">No facebook account selected.</p>
                </div>
            }

            {/* Facebook Preview */}
            {(selectedSocial.includes('x') && activeSocialButton === 4) ?
                <XPreview data={{postCaption, setShowText, showText, postImages, postVideos, fileType}}/>
                : activeSocialButton === 4 && <div className="post w-[94%] min-h-[10rem] bg-[#ffffff] rounded-[3px] flex justify-center items-center" >
                    <p className="message font-bold text-[.8rem] text-[#d5d5d5]">No x account selected.</p>
                </div>
            }
        </>
    )
}

export default PostPreview