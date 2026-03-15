// Declares a React functional component named DessertsList.
// props means properties passed from a parent component, in this case from App.js.
const DessertsList = (props) => {

  // A new variable that will store processed desserts.
  // A props.data is accesses the dessert array sent from the parent component.
 const lowCaloriesDesserts = props.data

 // .filter() is a JavaScript array method and its purpose is removes items that do not meet a condition.
   .filter((dessert) => {
     return dessert.calories < 500;
   })

  // .sort() sorts the array. (a, b) are two items being compared.
   .sort((a, b) => { 
     return a.calories - b.calories; 
   })

   // .map() transforms each array item into React JSX elements. Instead of returning objects, we return HTML elements.
   // Each dessert becomes a list item (<li>).
   .map((dessert) => { 
     return ( 
       <li>
         {dessert.name} - {dessert.calories} cal 
       </li> 
     ); 
   }); 
 return <ul>{lowCaloriesDesserts}</ul>; 

}
export default DessertsList; 

