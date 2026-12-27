const getSVG = (quote, author, props = {}) => {
  // if (typeof props !== 'object') {
  //   console.log('Properties must be an Object')
  //   return 'error'
  // }
    const { color = '48F73B', background = '000000', height = '200', width = '700' } = props; // default values
    return `<svg width="${props.width}" height="${props.height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&amp;display=swap');

      .quote-card {
        box-sizing: border-box;
        width: 100%;
        height: 100%;
        background: #${props.background};
        color: #${props.color};
        border: 1px solid #4d4d4d;
        padding: 26px 44px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;
        position: relative;
        font-family: "Cormorant Garamond", Georgia, "Times New Roman", serif;
      }

      .quote-card .mark {
        position: absolute;
        top: 10px;
        left: 22px;
        font-family: Georgia, "Times New Roman", serif;
        font-size: 44px;
        line-height: 1;
        color: #fff;
        opacity: 0.45;
      }

      .quote-card .text {
        margin: 0;
        font-size: 18px;
        font-weight: 300;
        line-height: 1.5;
        letter-spacing: 0.01em;
      }

      .quote-card .author {
        margin: 14px 0 0;
        font-size: 13px;
        font-style: italic;
        font-weight: 400;
        letter-spacing: 0.06em;
        opacity: 0.8;
      }
    </style>
  </defs>

  <foreignObject width="100%" height="100%">
    <div xmlns="http://www.w3.org/1999/xhtml" class="quote-card">
      <span class="mark">&quot;</span>
      <p class="text">${quote}</p>
      <p class="author">${author}</p>
    </div>
  </foreignObject>
</svg>
    `
  }

  module.exports = { getSVG };
