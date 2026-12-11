/* Default catalogue (₹). Admin edits are saved in LocalStorage. */
const DEFAULT_PRODUCTS=[
["Belgian Truffle Cake","Cakes",899,4.8,"🎂","Rich dark chocolate truffle layers."],
["Red Velvet Cake","Cakes",799,4.7,"🍰","Cream cheese frosted classic."],
["Pineapple Cake","Cakes",649,4.4,"🍍","Light sponge with fresh pineapple."],
["Choco Chip Cupcakes (6)","Cupcakes",399,4.6,"🧁","Soft, buttery, topped with ganache."],
["Vanilla Bean Cupcakes (6)","Cupcakes",349,4.5,"🧁","Madagascan vanilla frosting."],
["Butter Cookies Box","Cookies",299,4.6,"🍪","Crisp, melt-in-mouth butter cookies."],
["Oat & Raisin Cookies","Cookies",249,4.3,"🍪","Wholesome, lightly sweet."],
["Glazed Donuts (4)","Donuts",249,4.5,"🍩","Fluffy yeast donuts, sugar glaze."],
["Nutella Filled Donuts (4)","Donuts",329,4.8,"🍩","Hazelnut cream centre."],
["Butter Croissant","Pastries",119,4.7,"🥐","Flaky, 27 layers of butter."],
["Almond Danish","Pastries",149,4.6,"🥧","Frangipane with toasted almonds."],
["Sourdough Loaf","Breads",179,4.5,"🍞","48-hour slow fermented."],
["Garlic Bread","Breads",129,4.2,"🥖","Herb butter, oven crisp."],
["Dark Chocolate Box (12)","Chocolates",599,4.8,"🍫","Handmade assorted pralines."],
["Hazelnut Bonbons","Chocolates",449,4.5,"🍫","Roasted hazelnut and milk chocolate."],
["Custom Photo Cake","Custom cakes",1499,4.9,"🎨","Your design, your message (1kg)."]
].map((p,i)=>({id:i+1,name:p[0],cat:p[1],price:p[2],rating:p[3],emoji:p[4],desc:p[5],best:p[3]>=4.7}));
