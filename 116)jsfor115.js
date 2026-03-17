const form=document.querySelector('#searchForm');

form.addEventListener('submit',async function(e) {
e.preventDefault();
const searchTerm=form.elements.query.value;
const config= {params : {q: searchTerm} }
 const res= await axios.get(`https://api.tvmaze.com/search/shows?q=${searchTerm}`,config);
makeImages(res.data)
form.elements.query.value=' ';
})


let s=document.createElement('SECTION');
document.body.appendChild(s);


const makeImages =(shows) => {
s.innerHTML="";

    for(let result of shows) {
    if(result.show.image){
    const img = document.createElement('IMG');
    img.src= result.show.image.medium;
    s.appendChild(img);
    }
    }
}