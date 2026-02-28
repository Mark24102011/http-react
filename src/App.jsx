import React, { Component } from "react";
import './App.css'
import axios from "axios";

axios.defaults.baseURL = "https://api.giphy.com/v1/gifs";

const ArticleList = ({ articles }) => (
  <ul className="ul">
    {articles.map(({ id, title, images }) => (
      <li className="li" key={id}>
        <img className="img" src={images.original.url} alt={title} />
      </li>
    ))}
  </ul>
);

class App extends Component {
  state = {
    articles: [],
    inputValue: "",
    allArticles: [],
  };

  async componentDidMount() {
    const response = await axios.get(
      "/search?api_key=40Sa0xmOODTjqMz7eYkchahycCEq9Qmz&q=cat&limit=10"
    );
    console.log(response.data.data)
    this.setState({ articles: response.data.data, allArticles: response.data.data });
  }

  handleChange = (evt) => {
    const inputValue = evt.target.value;
    const filtered = this.state.allArticles.filter((gif) =>
      gif.title.includes(inputValue)
    );
    this.setState({ inputValue, articles: filtered });
  };

  render() {
    const { articles, inputValue } = this.state;
    return (
      <div className="App">
        <input type="text" className="input" value={inputValue} onChange={this.handleChange} />
        {articles.length > 0 && <ArticleList articles={articles} />}
      </div>
    );
  }
}

export default App;
