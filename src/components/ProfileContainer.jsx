import ProfileCard from "./ProfileCard";

const ProfileContainer = () => {
    const profiles = [
        {name: "Marc Andy", age:"27", bio:"Full Stack"},
        {name: "Jhon", age:"24", bio:"Produc Manager"},
        {name: "Paul", age:"32", bio:"QA Tester"},
    ]
    return (
        <div className='profileContainer'>
            {profiles.map((profile)=> {
                return (<ProfileCard
                    name={profile.name}
                    age={profile.age}
                    bio={profile.bio}
                    />
                )
            })}
        </div>
        
    );
}

export default ProfileContainer