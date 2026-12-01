export const U=id=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=70`;
export const bg=(id,shade='linear-gradient(90deg,#14171cf2 30%,#14171c99)')=>({backgroundImage:`${shade},url(${U(id)})`});
export const dt=v=>v?new Date(v).toLocaleDateString():'';
export const COLORS=['#ff6a1a','#ffb02e','#2fd18b'];
export const CATS=['Cardio','Strength','Flexibility','Sports'];
