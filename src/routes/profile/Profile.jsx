import './profile.scss';
import List from "../../components/navbar/list/List.jsx"
import Chat from "../../components/navbar/chat/Chat.jsx"

function ProfilePage(){
    return (
    <div className='profilePage'>
        <div className="details">
            <div className="wrapper">
                <div className="title">
                 <h1>User Information</h1>
                        <button>Updates Profile</button>
                    </div>
                    <div className="info">
                        <span>Avatar:{""}
                        <img 
                        src="https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg" 
                        alt=""/>
                        </span>
                        <span>Username:<b>John Doe</b></span>
                        <span>E-mail:<b>john@gmail.com</b></span>
                    </div>
                    <div className="title">
                        <h1>My List</h1>
                        <button>Creates New Post</button>
                    </div>
                    <List/>
                    <div className="title">
                        <h1>Saved List</h1>
                        <button>Create New Post</button>
                    </div>
                    <List/>
                </div>
            </div>
            <div className="chatContainer">
                <div className="wrapper">
                    <Chat/>
                </div>
            </div>
        </div>
    )
}
export default ProfilePage;