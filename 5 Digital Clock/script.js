
const div = document.querySelector('div');

// setInterval ye krega ki woh her 1 sec baad function ko run krta rhega,jisse hume refresh krne ki jrurat nhi pdegii.
setInterval(() => {
    let time = new Date();  //Fn to print date & Time
    div.textContent = time.toLocaleTimeString();
}, 1000)

