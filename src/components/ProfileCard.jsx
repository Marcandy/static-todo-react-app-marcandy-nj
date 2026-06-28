const ProfileCard = ({ name, age, bio }) => {
    return (
        <div className="profileCard">
            <h4>Name {name}</h4>
            <p>Age: {age}</p>
            <p>Bio: {bio}</p>
        </div>
    );
}


export default ProfileCard;