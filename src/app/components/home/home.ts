import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  public recipes: any[] = [
  {
    id: 1,
    name: 'Khachapuri',
    category: 'Georgian',
    image: 'assets/images/pizza.jpeg',
    cookingTime: '40 min'
  },
  {
    id: 2,
    name: 'Pizza',
    category: 'Italian',
    image: 'assets/images/pizza.jpeg',
    cookingTime: '30 min'
  },
  {
    id: 3,
    name: 'Burger',
    category: 'Fast Food',
    image: 'assets/images/pizza.jpeg',
    cookingTime: '20 min'
  },
  {
    id: 4,
    name: 'Caesar Salad',
    category: 'Salad',
    image: 'assets/images/pizza.jpeg',
    cookingTime: '15 min'
  },
  {
    id: 5,
    name: 'Sushi',
    category: 'Japanese',
    image: 'assets/images/pizza.jpeg',
    cookingTime: '50 min'
  },
  {
    id: 6,
    name: 'Pasta Carbonara',
    category: 'Italian',
    image: 'assets/images/pizza.jpeg',
    cookingTime: '25 min'
  },
  {
    id: 7,
    name: 'Chicken Soup',
    category: 'Soup',
    image: 'assets/images/pizza.jpeg',
    cookingTime: '45 min'
  },
  {
    id: 8,
    name: 'Chocolate Cake',
    category: 'Dessert',
    image: 'assets/images/pizza.jpeg',
    cookingTime: '60 min'
  }
];
addFunc(){
  alert("Added successfully")
}
public category: string =""
enterFunc(){
  if (this.category) {
    alert("კატეგორია შეყვანილია")
  }else (!this.category);{
    alert("შეიყვანეთ კატეგორია")
  }
}
}