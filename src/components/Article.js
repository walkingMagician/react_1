import './Article.css'

function Article(props)
{
    return(
    <article>
      
        {/* <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Delectus ad quis fuga ut explicabo accusamus exercitationem cumque aliquam corrupti sunt! Blanditiis, voluptatum impedit atque repellendus molestias saepe! Quod, soluta. Eligendi.</p> */}
      <h2>{props.title}</h2>
      <p>{props.content}</p>
      </article>
    );
}

export default Article;