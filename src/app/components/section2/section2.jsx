import "./section2.css";

const Props = ({name, surname, link, age}) => {
    return (
        <div>
            <h1>Hello my name is {name}</h1>
            <h1>My surname is {surname}</h1>
            <a href={link}>Here is the link of my bio</a>
            <h1>My age is {age}</h1>
            <button>+++</button>
        </div>
    )
}

export default Props;