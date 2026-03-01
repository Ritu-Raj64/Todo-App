btn = document.querySelector('.add-btn');
item = document.querySelector('input');
ul= document.querySelector('ul');

function addItem(){
    let text = item.value.trim();
    if(text === "") return;

    let li= document.createElement('li')
    li.innerText=text;

    btn=document.createElement('button');
    btn.innerText="Delete";

    li.appendChild(btn);
    ul.appendChild(li);

    item.value="";
}

btn.addEventListener('click',addItem)

item.addEventListener('keydown', function(e){
    if(e.key === 'Enter'){
        addItem();
    }
});


ul.addEventListener('click',function(e){
     delBtns=document.querySelector('li button');
    if(e.target.tagName=='BUTTON'){
       e.target.parentElement.remove();
        

    }
})