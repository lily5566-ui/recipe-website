//SHOWMORE & BACK BUTTONconst showMoreBtn=document.getElementById("showMoreBtn");
const showMoreBtn = document.getElementById("showMoreBtn");
const backBtn = document.getElementById("backBtn");

const recipeCards = document.querySelectorAll(".recipe-card");

// Store which cards were initially hidden
const initiallyHidden = [];

recipeCards.forEach(function(recipe) {
    if (recipe.classList.contains("hidden")) {
        initiallyHidden.push(recipe);
    }
});

showMoreBtn.addEventListener("click", function() {

    initiallyHidden.forEach(function(article) {
        article.classList.remove("hidden");
    });

    showMoreBtn.classList.add("hidden");
    backBtn.classList.remove("hidden");

});

backBtn.addEventListener("click", function() {

    initiallyHidden.forEach(function(article) {
        article.classList.add("hidden");
    });

    backBtn.classList.add("hidden");
    showMoreBtn.classList.remove("hidden");

});

//BACK TO TOP BUTTON

let backToTop=document.getElementById("backToTop");

window.addEventListener("scroll", function(){
    if(window.scrollY > 300){
      backToTop.style.display="block";
    }
    else{
        backToTop.style.display="none";
    }
});

backToTop.addEventListener("click", function(){
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});

// SHARE BUTTON WORKING
let shareButtons = document.querySelectorAll(".share-btn");

shareButtons.forEach(button => {

    button.addEventListener("click", (e) => {

        e.stopPropagation();

        let options = button.parentElement.nextElementSibling;

        document.querySelectorAll(".share-options").forEach(option => {
            if (option !== options) {
                option.classList.add("hidden");
            }
        });

        options.classList.toggle("hidden");

    });

});

//POPUP CONTENT-
const card = document.getElementById("biryan-card");
const card2=document.getElementById("french-fry");
const card3=document.getElementById("paneer");
const popup = document.getElementById("recipe-popup");
const card4=document.getElementById("pasta");
const card5=document.getElementById("fried-rice");
const card6=document.getElementById("dhido");
const card7=document.getElementById("nepaliset");
const card8=document.getElementById("pad-thai");
const card9=document.getElementById("meat");
const card10=document.getElementById("mushroom");
const card11=document.getElementById("chore");
const card12=document.getElementById("pizza");
const card13=document.getElementById("rolls");
const card14=document.getElementById("samosa");

//BIRYANI
card.addEventListener("click", function () {

    popup.innerHTML = `
        <div class="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div class="bg-gray-300 w-[70%] p-6  grid grid-cols-2 h-[73%] rounded-xl relative">
            <!--Image-->
                <div class="left">
                 <img src="biryani.jpg" class="w-full h-full object-cover rounded-lg">
                </div>
            <!--POPUP--->
                <div class="right p-5">
                <button id="close-popup"
                    class="absolute right-4 top-2 text-2xl">
                    &times;
                </button>
        
                <h2 class="text-2xl font-bold mb-3">One-Pot Biryani</h2>

                <p class="my-4 text-gray-600">
                    Chicken biryani is a flavorful rice dish prepared with aromatic spices, marinated chicken, basmati rice, fried onions, 
                    and fresh herbs. It is known for its rich taste and delicious aroma.
                </p>
                <div class="flex justify-between gap-6 mt-5">

                <div class="w-1/2">
                <h3 class="font-bold">Ingredients</h3>
        
                <ul class="list-disc ml-5 ">
                    <li>2 cups basmati rice</li>
                    <li>300g chicken</li>
                    <li>1 large onion (sliced)</li>
                    <li>1 tomato (chopped)</li>
                    <li>½ cup yogurt</li>
                    <li>1 tbsp ginger-garlic paste</li>
                    <li>1 tsp biryani masala</li>
                    <li>½ tsp turmeric powder</li>
                    <li>½ tsp red chilli powder</li>
                    <li>2 tbsp cooking oil or ghee</li>
                    <li>Mint and coriander leaves</li>
                    <li>Salt to taste</li>
                </ul>
                </div>

            <div class="w-[70%] border-2 bg-green-400  rounded-xl p-3">
            <h3 class="font-bold">Steps to follow</h3>
            <p class="text-md text-white text-justify">
            Begin by soaking the basmati rice for 20 minutes. Meanwhile, marinate the chicken with yogurt, ginger-garlic paste, and
            aromatic spices. Sauté onions until golden, add tomatoes and marinated chicken, and cook until tender. Partially cook the
            rice, then layer it over the chicken. Garnish with fresh mint and coriander, cover, and simmer on low heat until the flavors 
            blend beautifully. Serve warm with refreshing raita.
            </p>

            </div>
                </div>


                </div>

            </div>
        </div>
    `;

    document.getElementById("close-popup").addEventListener("click", function () {
        popup.innerHTML = "";
    });

});

//FRENCH FRIES
card2.addEventListener("click", function () {

    popup.innerHTML = `
        <div class="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div class="bg-gray-300 w-[70%] p-6  grid grid-cols-2 h-[73%] rounded-xl relative">
            <!--Image-->
                <div class="left">
                 <img src="fries.jpg" class="w-full h-[70%] object-cover rounded-lg">
                </div>
            <!--POPUP BTN--->
                <div class="right p-5">
                <button id="close-popup"
                    class="absolute right-4 top-2 text-2xl">
                    &times;
                </button>
                 <!--Dish Name-->
                <h2 class="text-2xl font-bold mb-3">French Fries</h2>
                <!--INTRO-->
                <p class="my-4 text-gray-600">
                    Crispy, golden potato strips with a crunchy exterior and a soft, fluffy center. A perfect snack served with ketchup or your
                     favorite dip.
                </p>
                <div class="flex justify-between gap-6 mt-5">
                 <!--INGREDIENTS-->
                <div class="w-1/2">
                <h3 class="font-bold">Ingredients</h3>
            
                <ul class="list-disc ml-5 ">
                    <li>3 medium-sized potatoes</li>
                    <li>2 cups cooking oil</li>
                    <li>½ tsp salt</li>
                    <li>½ tsp red chilli powder</li>
                    <li>½ tsp black pepper</li>
                    <li>1 tbsp cornflour (optional)</li>
                </ul>
                </div>

            <!--ACTUAL RECIPE-->
            <div class="w-[70%] border-2 bg-green-400  rounded-xl p-3">
            <h3 class="font-bold">Steps to follow</h3>
            <p class="text-md text-white text-justify leading-5">
            Start by peeling the potatoes and cutting them into thin, even strips. Soak them in cold water for about 20 minutes to remove excess starch,
             then drain and pat them completely dry. Toss the potato strips with cornflour for extra crispiness. Heat oil in a deep pan and fry the potatoes
              until lightly golden. Remove and let them rest briefly, then fry again until crispy and golden brown. Finally, season with salt, chilli powder, 
              and black pepper while still hot. Serve immediately with tomato ketchup or your favorite dip.
            </p>

            </div>
                </div>


                </div>

            </div>
        </div>
    `;

    document.getElementById("close-popup").addEventListener("click", function () {
        popup.innerHTML = "";
    });

});

//PANEER CURRY
card3.addEventListener("click", function () {

    popup.innerHTML = `
        <div class="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div class="bg-gray-300 w-[70%] p-6  grid grid-cols-2  rounded-xl relative">
            <!--Image-->
                <div class="left">
                 <img src="paneer.jpg" class="w-full h-full object-cover rounded-lg">
                </div>
            <!--POPUP BTN--->
                <div class="right p-5">
                <button id="close-popup"
                    class="absolute right-4 top-2 text-2xl">
                    &times;
                </button>

                 <!--DISH NAME-->
                <h2 class="text-2xl font-bold mb-3">Paneer Curry</h2>

                <!--INTRO-->
                <p class="my-4 text-gray-600">
                A rich and creamy Indian curry made with soft paneer cubes simmered in a flavorful tomato-onion gravy with aromatic spices. Perfect to enjoy with
                naan, roti, or steamed rice.
                </p>
                <div class="flex justify-between gap-6 mt-5">
                 <!--INGREDIENTS-->
                <div class="w-1/2">
                <h3 class="font-bold">Ingredients</h3>
            
                <ul class="list-disc ml-5 ">
                    <li>200g paneer (cubed)</li>
                    <li>2 medium onions (finely chopped)</li>
                    <li>2 tomatoes (pureed)</li>
                    <li>½ cup fresh cream</li>
                    <li>1 tbsp ginger-garlic paste</li>
                    <li>2 tbsp cooking oil or butter</li>
                    <li>½ tsp turmeric powder</li>
                    <li>1 tsp red chilli powder</li>
                    <li>1 tsp coriander powder</li>
                    <li>½ tsp garam masala</li>
                    <li>Salt to taste</li>
                    <li>½ tsp cumin seeds</li>
                    <li>Fresh coriander leaves</li>
                </ul>
                </div>

            <!--ACTUAL RECIPE-->
            <div class="w-[70%] border-2 bg-green-400  rounded-xl p-3">
            <h3 class="font-bold">Steps to follow</h3>
            <p class="text-md text-white text-justify leading-5">
              Begin by heating oil or butter in a pan and adding cumin seeds. Once they start to crackle, add the chopped onions and sauté until golden
              brown. Stir in the ginger-garlic paste and cook until fragrant. Add the tomato puree along with turmeric, chilli powder, coriander powder,
              and salt. Cook until the gravy thickens and the oil begins to separate. Gently add the paneer cubes and mix until well coated with the 
              spices. Pour in the fresh cream, sprinkle garam masala, and simmer for a few minutes. Garnish with fresh coriander leaves and serve hot
              with naan, roti, or rice.
            </p>

            </div>
                </div>


                </div>

            </div>
        </div>
    `;

    document.getElementById("close-popup").addEventListener("click", function () {
        popup.innerHTML = "";
    });

});

//PASTA
card4.addEventListener("click", function () {

    popup.innerHTML = `
        <div class="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div class="bg-gray-300 w-[70%] p-6  grid grid-cols-2  rounded-xl relative">
            <!--Image-->
                <div class="left">
                 <img src="pasta.jpg" class="w-full h-full object-cover rounded-lg">
                </div>
            <!--POPUP BTN--->
                <div class="right p-5">
                <button id="close-popup"
                    class="absolute right-4 top-2 text-2xl">
                    &times;
                </button>

                 <!--DISH NAME-->
                <h2 class="text-2xl font-bold mb-3">One-Pot Pasta Primavera</h2>

                <!--INTRO-->
                <p class="my-4 text-gray-600">
                  A delicious one-pot pasta dish loaded with fresh vegetables, herbs, and a light creamy sauce. Perfect for a
                  quick and satisfying meal.
                </p>
                <div class="flex justify-between gap-6 mt-5">
                 <!--INGREDIENTS-->
                <div class="w-1/2">
                <h3 class="font-bold">Ingredients</h3>
            
                <ul class="list-disc ml-5 ">
                    <li>200g penne pasta</li>
                    <li>1 cup broccoli florets (finely chopped)</li>
                    <li>½ red bell pepper (sliced) (pureed)</li>
                    <li>½ cup carrots (chopped)</li>
                    <li>½ cup sweet corn</li>
                    <li>2 garlic cloves (minced)</li>
                    <li>2 cups vegetable broth or water</li>
                    <li>½ cup fresh cream</li>
                    <li>2 tbsp olive oilr</li>
                    <li>Salt and black pepper</li>
                    <li>Grated cheese and parsley</li>
                </ul>
                </div>

            <!--ACTUAL RECIPE-->
            <div class="w-[70%] border-2 bg-green-400  rounded-xl p-3">
            <h3 class="font-bold">Steps to follow</h3>
            <p class="text-md text-white text-justify leading-5">
              Heat olive oil in a large pot and sauté garlic until fragrant. Add the chopped vegetables and cook for a few minutes. Stir in the pasta, 
              vegetable broth, salt, and pepper. Cover and cook until the pasta becomes tender, stirring occasionally. Add fresh cream and grated cheese,
               then mix until everything is coated in a smooth sauce. Garnish with parsley and serve warm.
            </p>

            </div>
                </div>


                </div>

            </div>
        </div>
    `;

    document.getElementById("close-popup").addEventListener("click", function () {
        popup.innerHTML = "";
    });

});

//FRIED RICE
card5.addEventListener("click", function () {

    popup.innerHTML = `
        <div class="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div class="bg-gray-300 w-[70%] p-6  grid grid-cols-2  rounded-xl relative">
            <!--Image-->
                <div class="left">
                 <img src="rice.jpg" class="w-full h-full object-cover rounded-lg">
                </div>
            <!--POPUP BTN--->
                <div class="right p-5">
                <button id="close-popup"
                    class="absolute right-4 top-2 text-2xl">
                    &times;
                </button>

                 <!--DISH NAME-->
                <h2 class="text-2xl font-bold mb-3">Fried Rice</h2>

                <!--INTRO-->
                <p class="my-4 text-gray-600">
                  A delicious and colorful rice dish made by stir-frying cooked rice with fresh vegetables, eggs, and flavorful sauces. It is quick to prepare and 
                  perfect for lunch or dinner.
                </p>
                <div class="flex justify-between gap-6 mt-5">
                 <!--INGREDIENTS-->
                <div class="w-1/2">
                <h3 class="font-bold">Ingredients</h3>
            
                <ul class="list-disc ml-5 ">
                    <li>2 cups cooked rice (preferably chilled)</li>
                    <li>1 small onion (chopped)</li>
                    <li>½ cup carrots (finely chopped)li>
                    <li>½ cup cabbage (shredded)</li>
                    <li>¼ cup green peas</li>
                    <li>2 eggs (optional)</li>
                    <li>2 cloves garlic (minced)</li>
                    <li>2 tbsp cooking oil</li>
                    <li>1 tbsp soy sauce</li>
                    <li>½ tsp black pepper</li>
                    <li>2 tbsp spring onions</li>
                    <li>Salt to taste</li>
                </ul>
                </div>

            <!--ACTUAL RECIPE-->
            <div class="w-[70%] border-2 bg-green-400  rounded-xl p-3">
            <h3 class="font-bold">Steps to follow</h3>
            <p class="text-md text-white text-justify leading-5">
             Start by heating oil in a large pan or wok. Add the minced garlic and chopped onion, and sauté until fragrant. If you are using eggs, push
              the vegetables to one side, crack the eggs into the pan, and scramble them until cooked. Add the carrots, cabbage, and green peas, then 
              stir-fry for a few minutes until slightly tender. Now add the cooked rice and mix everything well. Pour in the soy sauce, season with salt
               and black pepper, and stir-fry over medium-high heat until the rice is heated through. Finally, garnish with spring onions and serve hot.
            </p>

            </div>
                </div>


                </div>

            </div>
        </div>
    `;

    document.getElementById("close-popup").addEventListener("click", function () {
        popup.innerHTML = "";
    });

});

//DHIDO SET
card6.addEventListener("click", function () {

    popup.innerHTML = `
        <div class="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div class="bg-gray-300 w-[70%] h-[80vh] max-h-[80vh] p-6 grid grid-cols-2 rounded-xl relative overflow-y-auto">
            <!--Image-->
                <div class="left">
                 <img src="dhido.jpg" class="w-full h-full object-cover rounded-lg">
                </div>
            <!--POPUP BTN--->
                <div class="right p-5">
                <button id="close-popup"
                    class="absolute right-4 top-2 text-2xl">
                    &times;
                </button>

                 <!--DISH NAME-->
                <h2 class="text-2xl font-bold mb-3">Dhido Set</h2>

                <!--INTRO-->
                <p class="my-4 text-gray-600">
                  A traditional Nepali meal featuring warm, freshly prepared dhido served with flavorful dal, vegetable curry, and homemade achar. It is a wholesome 
                  and comforting dish enjoyed in many parts of Nepal.
                </p>
                <div class="flex justify-between gap-6 mt-5">
                 <!--INGREDIENTS-->
                <div class="w-1/2">
                <h3 class="font-bold">Ingredients</h3>
            
                <ul class="list-disc ml-5 ">
                    <li>1 cup millet flour or buckwheat flour</li>
                    <li>3 cups water</li>
                    <li>½ tsp salt</li>
                    <li>1 cup dal</li>
                    <li>1 cup seasonal vegetables</li>
                    <li>1 small onion (chopped)</li>
                    <li>1 tomato (chopped)</li>
                    <li>1 tbsp cooking oil</li>
                    <li>½ tsp turmeric powder</li>
                    <li>½ tsp cumin seeds</li>
                    <li>Salt to taste</li>
                    <li>Fresh coriander leaves</li>
                    <li>Achar for serving</li>
                </ul>
                </div>

            <!--ACTUAL RECIPE-->
            <div class="w-[70%] border-2 bg-green-400  rounded-xl p-3">
            <h3 class="font-bold">Steps to follow</h3>
            <p class="text-md text-white text-justify leading-5">
             Begin by bringing water to a boil in a heavy-bottomed pot and adding a little salt. Slowly add the millet or buckwheat flour while stirring
              continuously with a wooden spoon to prevent lumps from forming. Keep stirring and cooking until the mixture becomes thick, firm, and well
              combined. Meanwhile, prepare the dal by boiling it with turmeric and salt until soft. In another pan, heat oil, add cumin seeds and chopped
              onion, and sauté until golden. Add tomatoes and seasonal vegetables, then cook with a little water until tender. Serve the warm dhido with 
              dal, vegetable curry, and your favorite achar.
            </p>

            </div>
                </div>


                </div>

            </div>
        </div>
    `;

    document.getElementById("close-popup").addEventListener("click", function () {
        popup.innerHTML = "";
    });

});

//Nepali Khana Set
card7.addEventListener("click", function () {

    popup.innerHTML = `
        <div class="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div class="bg-gray-300 w-[70%] p-6  grid grid-cols-2  rounded-xl relative">
            <!--Image-->
                <div class="left">
                 <img src="nepaliset.jpg" class="w-full h-full object-cover rounded-lg">
                </div>
            <!--POPUP BTN--->
                <div class="right p-5">
                <button id="close-popup"
                    class="absolute right-4 top-2 text-2xl">
                    &times;
                </button>

                 <!--DISH NAME-->
                <h2 class="text-2xl font-bold mb-3">Nepali Khana Set</h2>

                <!--INTRO-->
                <p class="my-4 text-gray-600">
                 A traditional Nepali meal served with steamed rice, lentil soup, seasonal vegetable curry, leafy greens, and spicy achar. It brings together a variety of 
                 flavors in one satisfying plate.
                </p>
                <div class="flex justify-between gap-6 mt-5">
                 <!--INGREDIENTS-->
                <div class="w-1/2">
                <h3 class="font-bold">Ingredients</h3>
            
                <ul class="list-disc ml-5 ">
                    <li>2 cups rice</li>
                    <li>- 1 cup lentils (dal)</li>
                    <li>1 cup seasonal vegetables</li>
                    <li>1 cup spinach or mustard greens</li>
                    <li>1 onion (chopped)</li>
                    <li>1 tomato (chopped)</li>
                    <li>2 cloves garlic</li>
                    <li>½ tsp turmeric powder</li>
                    <li>½ tsp cumin seeds</li>
                    <li>2 tbsp cooking oil</li>
                    <li>Salt to taste</li>
                    <li>Achar for serving</li>
                    <li>Fresh coriander leaves</li>
                </ul>
                </div>

            <!--ACTUAL RECIPE-->
            <div class="w-[70%] border-2 bg-green-400  rounded-xl p-3">
            <h3 class="font-bold">Steps to follow</h3>
            <p class="text-md text-white text-justify leading-5">
             Start by washing the rice thoroughly and cooking it in water until soft and fluffy. For the dal, rinse the lentils and boil them with turmeric, 
             salt, and enough water until they become tender. Heat oil in a separate pan, add cumin seeds, garlic, and chopped onion, and sauté until fragrant.
              Add the tomatoes and vegetables, season with salt and turmeric, and cook until tender. In another pan, lightly sauté the leafy greens with garlic
               and a little oil. Arrange the steamed rice, dal, vegetable curry, and greens on a plate. Add your favorite achar on the side and serve while warm.
            </p>

            </div>
                </div>


                </div>

            </div>
        </div>
    `;

    document.getElementById("close-popup").addEventListener("click", function () {
        popup.innerHTML = "";
    });

});

//PAD THAI
card8.addEventListener("click", function () {

    popup.innerHTML = `
        <div class="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div class="bg-gray-300 w-[70%] h-[80vh] max-h-[80vh] p-6 grid grid-cols-2 rounded-xl relative ">
            <!--Image-->
                <div class="left">
                 <img src="pad-thai.jpg" class="w-full h-[67%] object-cover rounded-lg">
                </div>
            <!--POPUP BTN--->
                <div class="right p-5">
                <button id="close-popup"
                    class="absolute right-4 top-2 text-2xl">
                    &times;
                </button>

                 <!--DISH NAME-->
                <h2 class="text-2xl font-bold mb-3">Pad Thai</h2>

                <!--INTRO-->
                <p class="my-4 text-gray-600">
                 A popular Thai stir-fried noodle dish prepared with rice noodles, vegetables, eggs, and a sweet, tangy, and savory sauce. It is usually garnished with 
                 crushed peanuts and fresh lime.
                </p>
                <div class="flex justify-between gap-6 mt-5">
                 <!--INGREDIENTS-->
                <div class="w-1/2">
                <h3 class="font-bold">Ingredients</h3>
            
                <ul class="list-disc ml-5 ">
                    <li>200g rice noodles</li>
                    <li>150g shrimp or tofu</li>
                    <li>2 eggs</li>
                    <li>½ cup bean sprouts</li>
                    <li>1 small carrot (thinly sliced)</li>
                    <li>2 cloves garlic (minced)</li>
                    <li>2 tbsp cooking oil</li>
                    <li>2 tbsp fish sauce or soy sauce</li>
                    <li>1 tbsp tamarind paste</li>
                    <li>1 tbsp sugar</li>
                    <li>2 tbsp crushed peanuts</li>
                    <li>- 1 lime</li>
                    <li>2 spring onions</li>
                </ul>
                </div>

            <!--ACTUAL RECIPE-->
            <div class="w-[70%] border-2 bg-green-400  rounded-xl p-3">
            <h3 class="font-bold">Steps to follow</h3>
            <p class="text-md text-white text-justify leading-5">
              Begin by soaking the rice noodles in warm water until they become soft but still slightly firm. In a small bowl, mix the fish sauce or 
              soy sauce with tamarind paste and sugar to prepare the sauce. Heat oil in a wok, add garlic, and sauté until fragrant. Add the shrimp or 
              tofu and cook until done. Push everything to one side, crack in the eggs, and scramble them gently. Add the softened noodles and prepared
               sauce, then toss everything together until the noodles absorb the flavors. Mix in the carrots and bean sprouts and cook briefly. Finish 
               with crushed peanuts, chopped spring onions, and a squeeze of fresh lime before serving.
            </p>

            </div>
                </div>


                </div>

            </div>
        </div>
    `;

    document.getElementById("close-popup").addEventListener("click", function () {
        popup.innerHTML = "";
    });

});

//MEAT LOAF
card9.addEventListener("click", function () {

    popup.innerHTML = `
        <div class="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div class="bg-gray-300 w-[70%] h-[80vh] max-h-[80vh] p-6 grid grid-cols-2 rounded-xl relative ">
            <!--Image-->
                <div class="left">
                 <img src="meat-loaf.jpg" class="w-full h-[67%] object-cover rounded-lg">
                </div>
            <!--POPUP BTN--->
                <div class="right p-5">
                <button id="close-popup"
                    class="absolute right-4 top-2 text-2xl">
                    &times;
                </button>

                 <!--DISH NAME-->
                <h2 class="text-2xl font-bold mb-3">Meat Loaf</h2>

                <!--INTRO-->
                <p class="my-4 text-gray-600">
                 A comforting baked dish made with seasoned ground meat, breadcrumbs, onions, and herbs. It is shaped into a loaf, baked until tender, and finished
                  with a delicious tomato glaze.
                </p>
                <div class="flex justify-between gap-6 mt-5">
                 <!--INGREDIENTS-->
                <div class="w-1/2">
                <h3 class="font-bold">Ingredients</h3>
            
                <ul class="list-disc ml-5 ">
                    <li>500g ground beef or chicken</li>
                    <li>1 cup breadcrumbs</li>
                    <li>1 small onion (finely chopped)li>
                    <li>1 egg</li>
                    <li>2 cloves garlic (minced)</li>
                    <li>¼ cup milk</li>
                    <li>2 tbsp tomato ketchup</li>
                    <li>1 tbsp Worcestershire sauce (optional)</li>
                    <li>½ tsp black pepper</li>
                    <li>½ tsp salt</li>
                    <li>½ tsp dried herbs</li>
                    <li>2 tbsp ketchup for topping</li>
                </ul>
                </div>

            <!--ACTUAL RECIPE-->
            <div class="w-[70%] border-2 bg-green-400  rounded-xl p-3">
            <h3 class="font-bold">Steps to follow</h3>
            <p class="text-md text-white text-justify leading-5">
             First, preheat your oven to 180°C. In a large bowl, combine the ground meat, breadcrumbs, chopped onion, garlic, egg, milk, ketchup, Worcestershire sauce,
             salt, pepper, and dried herbs. Mix everything gently until well combined, making sure not to overmix. Shape the mixture into a loaf and place it in a 
             greased baking dish. Spread ketchup over the top to create a flavorful glaze. Bake for about 50–60 minutes, or until the meat is fully cooked. Allow it to
             rest for a few minutes before slicing and serving.
            </p>

            </div>
                </div>


                </div>

            </div>
        </div>
    `;

    document.getElementById("close-popup").addEventListener("click", function () {
        popup.innerHTML = "";
    });

});

//MUSHROOM PENNE
card10.addEventListener("click", function () {

    popup.innerHTML = `
        <div class="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div class="bg-gray-300 w-[70%] p-6  grid grid-cols-2  rounded-xl relative">
            <!--Image-->
                <div class="left">
                 <img src="cremy-mushroom-penne.jpg" class="w-full h-full object-cover rounded-lg">
                </div>
            <!--POPUP BTN--->
                <div class="right p-5">
                <button id="close-popup"
                    class="absolute right-4 top-2 text-2xl">
                    &times;
                </button>

                 <!--DISH NAME-->
                <h2 class="text-2xl font-bold mb-3">Creamy Mushroom Penne</h2>

                <!--INTRO-->
                <p class="my-4 text-gray-600">
                 A rich and creamy pasta dish made with penne, sautéed mushrooms, garlic, and a smooth cream sauce. It is a comforting meal with a
                 delicious earthy flavor.
                </p>
                <div class="flex justify-between gap-6 mt-5">
                 <!--INGREDIENTS-->
                <div class="w-1/2">
                <h3 class="font-bold">Ingredients</h3>
            
                <ul class="list-disc ml-5 ">
                    <li>200g penne pasta</li>
                    <li>200g mushrooms (sliced)</li>
                    <li>½ cup fresh cream</li>
                    <li>2 cloves garlic (minced)</li>
                    <li>1 small onion (chopped)</li>
                    <li>2 tbsp butter</li>
                    <li>¼ cup grated Parmesan cheese</li>
                    <li>½ tsp black pepper</li>
                    <li>½ tsp dried oregano</li>
                    <li>Salt to taste</li>
                    <li>Fresh parsley</li>
                </ul>
                </div>

            <!--ACTUAL RECIPE-->
            <div class="w-[70%] border-2 bg-green-400  rounded-xl p-3">
            <h3 class="font-bold">Steps to follow</h3>
            <p class="text-md text-white text-justify leading-5">
              Start by boiling the penne pasta in salted water according to the package instructions until tender but still firm. Drain the pasta 
               keep a little pasta water aside. Heat butter in a pan, add the chopped onion and garlic, and sauté until fragrant. Add the sliced
                mushrooms and cook until they soften and release their moisture. Pour in the fresh cream, season with salt, black pepper, and oregano, 
                and stir gently. Add the grated Parmesan cheese and allow the sauce to thicken slightly. Finally, add the cooked penne and toss until 
                every piece is coated with the creamy mushroom sauce. Garnish with fresh parsley and serve warm.
            </p>

            </div>
                </div>


                </div>

            </div>
        </div>
    `;

    document.getElementById("close-popup").addEventListener("click", function () {
        popup.innerHTML = "";
    });

});

//CHORE BATURE
card11.addEventListener("click", function () {

    popup.innerHTML = `
        <div class="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div class="bg-gray-300 w-[70%] h-[80vh] max-h-[80vh] p-6 grid grid-cols-2 rounded-xl relative overflow-y-auto">
            <!--Image-->
                <div class="left">
                 <img src="chore-bature.jpg" class="w-full h-full object-cover rounded-lg">
                </div>
            <!--POPUP BTN--->
                <div class="right p-5">
                <button id="close-popup"
                    class="absolute right-4 top-2 text-2xl">
                    &times;
                </button>

                 <!--DISH NAME-->
                <h2 class="text-2xl font-bold mb-3">Chore Bature</h2>

                <!--INTRO-->
                <p class="my-4 text-gray-600">
                 A popular North Indian dish consisting of spicy chickpea curry served with soft, fluffy, deep-fried bread called bhature. It is a flavorful and filling meal often 
                 enjoyed for breakfast or lunch.
                </p>
                <div class="flex justify-between gap-6 mt-5">
                 <!--INGREDIENTS-->
                <div class="w-1/2">
                <h3 class="font-bold">Ingredients</h3>
            
                <ul class="list-disc ml-5 ">
                    <li>2 cups boiled chickpeas)</li>
                    <li>2 medium onions (finely chopped)</li>
                    <li>2 tomatoes (pureed)</li>
                    <li>1 tbsp ginger-garlic paste</li>
                    <li>1 tsp chole masala</li>
                    <li>½ tsp turmeric powder</li>
                    <li>1 tsp red chilli powder</li>
                    <li>1 tsp coriander powder</li>
                    <li>2 tbsp cooking oil</li>
                    <li>Salt to taste</li>
                    <li>½ tsp cumin seeds</li>
                    <li>Fresh coriander leaves</li>
                     For bature
                    <li>2 cups all-purpose flour</li>
                    <li>½ cup yogurt</li>
                    <li>½ tsp baking powder</li>
                    <li>½ tsp salt</li>
                    <li>1 tsp sugar</li>
                    <li>Oil for deep frying</li>
                </ul>
                </div>

            <!--ACTUAL RECIPE-->
            <div class="w-[70%] border-2 bg-green-400  rounded-xl p-3">
            <h3 class="font-bold">Steps to follow</h3>
            <p class="text-md text-white text-justify leading-5">
             Begin by mixing the flour, yogurt, baking powder, salt, and sugar in a bowl. Add a little water if needed and knead until you get a soft dough. 
             Cover it and allow it to rest for about 2 hours. Meanwhile, heat oil in a pan, add cumin seeds and chopped onions, and sauté until golden brown.
              Stir in the ginger-garlic paste, tomato puree, turmeric, chilli powder, and chole masala. Cook until the spices blend together and the oil begins
             to separate. Add the boiled chickpeas along with a little water and simmer until the curry thickens. To prepare the bhature, divide the rested dough
                into small balls, roll each into an oval shape, and deep-fry in hot oil until puffed and golden. Serve the hot bhature with chole curry.
            </p>

            </div>
                </div>


                </div>

            </div>
        </div>
    `;

    document.getElementById("close-popup").addEventListener("click", function () {
        popup.innerHTML = "";
    });

});

//LOADED CHEESE PIZZA
card12.addEventListener("click", function () {

    popup.innerHTML = `
        <div class="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div class="bg-gray-300 w-[70%] p-6  grid grid-cols-2  rounded-xl relative">
            <!--Image-->
                <div class="left">
                 <img src="loaded-cheese-pizza.jpg" class="w-full h-full object-cover rounded-lg">
                </div>
            <!--POPUP BTN--->
                <div class="right p-5">
                <button id="close-popup"
                    class="absolute right-4 top-2 text-2xl">
                    &times;
                </button>

                 <!--DISH NAME-->
                <h2 class="text-2xl font-bold mb-3">Loaded Cheesse Pizza</h2>

                <!--INTRO-->
                <p class="my-4 text-gray-600">
                  A delicious homemade pizza topped with rich tomato sauce, melted cheese, and a variety of colorful vegetables. It is a cheesy and satisfying
                   dish perfect for sharing.
                </p>
                <div class="flex justify-between gap-6 mt-5">
                 <!--INGREDIENTS-->
                <div class="w-1/2">
                <h3 class="font-bold">Ingredients</h3>
            
                <ul class="list-disc ml-5 ">
                    <li>1 pizza base</li>
                    <li>½ cup pizza sauce</li>
                    <li>1 cup mozzarella cheese (grated)</li>
                    <li>½ green bell pepper (sliced)</li>
                    <li>½ red bell pepper (sliced)</li>
                    <li>1 small onion (sliced)</li>
                    <li>¼ cup black olives</li>
                    <li>¼ cup sweet corn</li>
                    <li>½ tsp oregano</li>
                    <li>½ tsp chilli flakes</li>
                    <li>1 tsp olive oil</li>
                </ul>
                </div>

            <!--ACTUAL RECIPE-->
            <div class="w-[70%] border-2 bg-green-400  rounded-xl p-3">
            <h3 class="font-bold">Steps to follow</h3>
            <p class="text-md text-white text-justify leading-5">
             First, preheat your oven to 200°C. Place the pizza base on a baking tray and spread the pizza sauce evenly over the surface. Sprinkle a generous layer of
              mozzarella cheese over the sauce. Arrange the sliced bell peppers, onion, olives, and sweet corn on top. Add another little layer of cheese, followed by 
              oregano and chilli flakes for extra flavor. Drizzle a little olive oil over the toppings and bake for about 12–15 minutes, or until the cheese melts and
               the crust becomes golden and crispy. Slice the pizza and serve hot.
            </p>

            </div>
                </div>


                </div>

            </div>
        </div>
    `;

    document.getElementById("close-popup").addEventListener("click", function () {
        popup.innerHTML = "";
    });

});

//YUMMY SPRING ROLLS
card13.addEventListener("click", function () {

    popup.innerHTML = `
        <div class="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div class="bg-gray-300 w-[70%] p-6  grid grid-cols-2  rounded-xl relative">
            <!--Image-->
                <div class="left">
                 <img src="spring-rolls.png" class="w-full h-full object-cover rounded-lg">
                </div>
            <!--POPUP BTN--->
                <div class="right p-5">
                <button id="close-popup"
                    class="absolute right-4 top-2 text-2xl">
                    &times;
                </button>

                 <!--DISH NAME-->
                <h2 class="text-2xl font-bold mb-3">Yummy Spring Rolls</h2>

                <!--INTRO-->
                <p class="my-4 text-gray-600">
                 Crispy golden rolls filled with a delicious mixture of fresh vegetables and flavorful seasonings. They make a perfect snack or appetizer when served 
                 with a dipping sauce.
                </p>
                <div class="flex justify-between gap-6 mt-5">
                 <!--INGREDIENTS-->
                <div class="w-1/2">
                <h3 class="font-bold">Ingredients</h3>
            
                <ul class="list-disc ml-5 ">
                    <li>8 spring roll wrappers</li>
                    <li>1 cup cabbage (shredded)</li>
                    <li>½ cup carrots (thinly sliced)</li>
                    <li>½ cup capsicum (thinly sliced)</li>
                    <li>½ cup bean sprouts</li>
                    <li>2 cloves garlic (minced)</li>
                    <li>1 tbsp soy sauce</li>
                    <li>½ tsp black pepper</li>
                    <li>1 tbsp cooking oil</li>
                    <li>1 tbsp flour mixed with water (for sealing)</li>
                    <li>Oil for deep frying</li>
                </ul>
                </div>

            <!--ACTUAL RECIPE-->
            <div class="w-[70%] border-2 bg-green-400  rounded-xl p-3">
            <h3 class="font-bold">Steps to follow</h3>
            <p class="text-md text-white text-justify leading-5">
              Heat a tablespoon of oil in a pan and add the minced garlic. Sauté briefly before adding the cabbage, carrots, capsicum, and bean sprouts.
               Stir-fry the vegetables for a few minutes until slightly tender but still crunchy. Add soy sauce and black pepper, then mix everything
                well and allow the filling to cool. Place a spring roll wrapper on a flat surface and add a spoonful of filling near one corner. Fold the
                 sides inward, roll it tightly, and seal the edge using the flour-and-water mixture. Repeat with the remaining wrappers. Heat oil in a deep 
                 pan and fry the rolls until golden brown and crispy. Serve hot with your favorite dipping sauce.
            </p>

            </div>
                </div>


                </div>

            </div>
        </div>
    `;

    document.getElementById("close-popup").addEventListener("click", function () {
        popup.innerHTML = "";
    });

});

//SAMOSA
card14.addEventListener("click", function () {

    popup.innerHTML = `
        <div class="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div class="bg-gray-300 w-[70%] h-[80vh] max-h-[80vh] p-6 grid grid-cols-2 rounded-xl relative overflow-y-auto">
            <!--Image-->
                <div class="left">
                 <img src="samosa.png" class="w-full h-full object-cover rounded-lg">
                </div>
            <!--POPUP BTN--->
                <div class="right p-5">
                <button id="close-popup"
                    class="absolute right-4 top-2 text-2xl">
                    &times;
                </button>

                 <!--DISH NAME-->
                <h2 class="text-2xl font-bold mb-3">Samosa</h2>

                <!--INTRO-->
                <p class="my-4 text-gray-600">
                 A popular crispy Indian snack filled with a spiced potato and pea mixture. These golden triangular pastries are crunchy on the outside and soft,
                 flavorful, and savory on the inside.
                </p>
                <div class="flex justify-between gap-6 mt-5">
                 <!--INGREDIENTS-->
                <div class="w-1/2">
                <h3 class="font-bold">Ingredients</h3>
            
                <ul class="list-disc ml-5 ">
                    <li>2 cups all-purpose flour</li>
                    <li>3 tbsp cooking oil or ghee</li>
                    <li>½ tsp salt</li>
                    <li>Water as needed</li>
                    <li>3 medium potatoes (boiled and mashed)</li>
                    <li>½ cup green peas</li>
                    <li>1 small onion (chopped)</li>
                    <li>1 tsp cumin seeds</li>
                    <li>½ tsp turmeric powder</li>
                    <li>1 tsp coriander powder</li>
                    <li>½ tsp garam masala</li>
                    <li>½ tsp red chilli powder</li>
                    <li>1 tbsp cooking oil</li>
                    <li>Fresh coriander leaves</li>
                    <li>Oil for deep frying</li>
                </ul>
                </div>

            <!--ACTUAL RECIPE-->
            <div class="w-[70%] border-2 bg-green-400  rounded-xl p-3">
            <h3 class="font-bold">Steps to follow</h3>
            <p class="text-md text-white text-justify leading-1">
             Begin by mixing the flour and salt in a bowl. Add the oil or ghee and rub it into the flour until the mixture becomes crumbly. Gradually add water and
              knead into a firm dough. Cover and let it rest for about 30 minutes. For the filling, heat oil in a pan and add cumin seeds. Stir in the chopped onion 
              and sauté until soft. Add the green peas, mashed potatoes, turmeric, coriander powder, garam masala, chilli powder, and salt. Mix everything well and 
              finish with fresh coriander leaves. Allow the filling to cool. Divide the dough into small balls, roll each into an oval shape, and cut it in half.
               Shape each half into a cone, fill it with the potato mixture, and seal the edges securely. Finally, deep-fry the samosas over medium-low heat until
                golden brown and crispy. Serve warm with mint or tamarind chutney.
            </p>

            </div>
                </div>


                </div>

            </div>
        </div>
    `;

    document.getElementById("close-popup").addEventListener("click", function () {
        popup.innerHTML = "";
    });

});

// SIDEBAR FILTERS
let filterOptions = document.querySelectorAll(".filter-option");
let noResults = document.getElementById("noResults");

filterOptions.forEach(function(option) {

    option.addEventListener("click", function() {

        let selectedFilter = option.innerText.toLowerCase().trim();
        let matchedCount = 0;

        recipeCards.forEach(function(recipe) {

            let matched = false;

            // Check category buttons
            let categories = recipe.querySelectorAll(".recipe-category");

            categories.forEach(function(category) {

                if (category.innerText.toLowerCase().trim() === selectedFilter) {
                    matched = true;
                }

            });

            // Check cooking time
            let timeText = recipe.innerText;
            let timeMatch = timeText.match(/(\d+)\s*min/i);

            if (timeMatch) {

                let cookingTime = Number(timeMatch[1]);

                if (selectedFilter === ">20min" && cookingTime > 20) {
                    matched = true;
                }

                if (selectedFilter === "<40min" && cookingTime < 40) {
                    matched = true;
                }

                if (selectedFilter === "20-40min" &&
                    cookingTime >= 20 && cookingTime <= 40) {
                    matched = true;
                }

            }

            // Check difficulty badge
            let difficulty = recipe.querySelector(".absolute.top-2.left-2");

            if (difficulty &&
                difficulty.innerText.toLowerCase().trim() === selectedFilter) {
                matched = true;
            }

            // Display matching recipes
            if (matched) {
                recipe.style.display = "flex";
                matchedCount++;
            } else {
                recipe.style.display = "none";
            }

        });

        // Show unavailable message if no recipe matches
        if (matchedCount === 0) {
            noResults.classList.remove("hidden");
        } else {
            noResults.classList.add("hidden");
        }

    });

});

//SEARCH BAR
let searchInput = document.getElementById("searchInput");
let suggestions = document.getElementById("suggestions");

// SHOW SEARCH SUGGESTIONS
searchInput.addEventListener("input", function() {

    let searchText = searchInput.value.toLowerCase().trim();

    suggestions.innerHTML = "";

    if (searchText === "") {
        suggestions.classList.add("hidden");
        return;
    }

    let matchedRecipes = [];

    recipeCards.forEach(function(recipe) {

        let recipeTitle = recipe.querySelector("p.font-medium");

        if (recipeTitle && recipeTitle.innerText.toLowerCase().includes(searchText)) {
            matchedRecipes.push(recipeTitle.innerText);
        }

    });

    suggestions.classList.remove("hidden");

    if (matchedRecipes.length === 0) {

        suggestions.innerHTML = `
            <p class="p-3 text-gray-500">
                Sorry, no recipes available.
            </p>
        `;

        return;
    }


    // DISPLAY SUGGESTIONS
    matchedRecipes.forEach(function(name) {

        let option = document.createElement("div");

        option.innerText = name;
        option.className = "p-3 cursor-pointer hover:bg-gray-200";


        // WHEN A SUGGESTION IS CLICKED
        option.addEventListener("click", function() {

            searchInput.value = name;

            suggestions.classList.add("hidden");

            recipeCards.forEach(function(recipe) {

                let recipeTitle = recipe.querySelector("p.font-medium");

                if (recipeTitle && recipeTitle.innerText === name) {

                    recipe.classList.remove("hidden");
                    recipe.style.display = "";

                    noResults.classList.add("hidden");

                    recipe.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });

                } else {

                    recipe.classList.add("hidden");

                }

            });

            showMoreBtn.classList.add("hidden");
            backBtn.classList.add("hidden");

        });

        suggestions.appendChild(option);

    });

});