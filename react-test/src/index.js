import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import {Email2, test2} from './Email'

// const el = <h1>TEST</h1>

test2()

const headers = (<div>
<div>
    <h1 className='text'>Тест</h1>
    <h2>Hello</h2>
</div>
<div>
    <h2 className='text'>Тест2</h2>
</div>
</div>)

const form = (
    <form>
        <input type='text'/>
    </form>
)
const style = {listStyle: 'none', backgroundColor: 'pink'}
const btnVal = 'new button'
const ul = (
    <ul style={style}>
        <li>1</li>
        <li>2</li>
        <li>3</li>
        <li>4</li>
        <li>5</li>
        <li>6</li>
    </ul>
)
const footesr = (<div>
    <div>ads</div>
</div>)
const inputStyles = {color: 'orange', border: '4px solid black'}
const el = (
    <div style={{backgroundColor: 'red', color: 'blue'}}>
        {headers}
        {form}
        {`5`+`2`}
        <br/>
        <input style={inputStyles} type='button' value={btnVal}/>
        {ul}
        {11+10}
        <div style={{backgroundColor: 'orange'}}>div</div>
        {footesr}
    </div>
)
// const el = React.createElement(
//     'h1',
//     { className: '' },
//     'Привет мир!'
// );
const person = {
    name: 'Roman',
    surname: 'Ivanov'
}

function TransformToStr(user) {
    return user.name + ' ' + user.surname
}

// const element = <h1>Hello, {TransformToStr(person)}</h1>
function sayHello(param) {
    if (param == true) {
        return <h1>Hi</h1>
    } else {
        return <h1>Goodbye</h1>
    }}

const p = true
let status

console.log(status)

// const element = sayHello(true)
// const element = <h1>Hello {(p == true) ? `success` : `error`}</h1>
function Header(props) {
    console.log(props)
    return <h1>{props.greet} {props.name}</h1>
}
// const element = <div>{Header()}  {Email()}</div>

function Email({text, count}) {
    return <i>{text + ' ' + count}</i>
}

// const [id, name, age] = [3213, 'Rob', 22]
// console.log(id,name,age);

const { greet: a, name: b } = {greet: 'hello', name: 'good'} 
console.log(a, b);

const root = ReactDOM.createRoot(document.getElementById(`root`))
root.render(<div><Header greet="hello" name="good"/> <Email text="messages" count="30"/></div>)



// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render( <
//     App / >
// );




