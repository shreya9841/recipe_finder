const appId = 'b2d3f1be';
const appKey = 'bda26ccb0c45aebd5885e8665c6a4155';
const baseUrl = `https://api.edamam.com/api/recipes/v2?type=public&app_id=${appId}&app_key=${appKey}`;
const recipecontainer = document.querySelector("#recipe-container");
const textSearch=document.querySelector('#textSearch');
const btnFind= document.querySelector(".btn");
const loadingEle=document.querySelector('#loading');

btnFind.addEventListener("click",()=>loadRecipes(textSearch.value));

textSearch.addEventListener("keyup",(e)=>{
    const inputVal=textSearch.value;
    if(e.keyCode === 13){
        loadRecipes(inputVal);

    }
});

const toggleLoad=(element, isShow)=>{
    element.classList.toggle('hide',isShow);
};

const setScrollPosition=()=>{
    recipecontainer.scrollTo({top:0,behavior:'smooth'});
};

function loadRecipes(type = "paneer") {
    toggleLoad(loadingEle,false);
    const url = `${baseUrl}&q=${type}`; 
    fetch(url)
        .then(res => res.json())
        .then((data) =>{
            renderRecipes(data.hits);
            toggleLoad(loadingEle,true);})
        .catch((error) => toggleLoad(loadingEle,true))
        .finally(()=> setScrollPosition());
}

loadRecipes();

const getRecipeStepsStr = (ingredientLines = []) => {
    let str = " ";
    for (var step of ingredientLines) {
        str = str + `<li>${step}</li>`;
    }
    return str;
};

const renderRecipes = (recipeList = []) => {
    recipecontainer.innerHTML=" ";
    recipeList.forEach(recipeObj => {
        // Corrected the property name from Label to label
        const { label: recipeTitle, ingredientLines, image: recipeImage } = recipeObj.recipe;
        const recipeStepStr = getRecipeStepsStr(ingredientLines);

        const htmlStr = `
            <div class="recipe">
                <div class="recipe-title">${recipeTitle}</div>
                <div class="recipe-image">
                    <img src="${recipeImage}" alt="food img">
                </div>
                <div class="recipe-text">
                    <ul>
                        ${recipeStepStr}
                    </ul>
                </div>
            </div>`;
        recipecontainer.insertAdjacentHTML("beforeend", htmlStr);
    });
};
