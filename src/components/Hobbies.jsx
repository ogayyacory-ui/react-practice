 import React, { Component } from 'react';

class Hobbies extends Component {
  render() {
    const hobbyList = [
      'Streaming', 'Walking', 'Traveling', 'Cooking', 
      'Writing', 'Reading', 'Gaming', 'Hiking', 
      'Photography', 'Music'
    ];

    return (
      <div style={{ padding: '20px' }}>
        <h1>My Hobbies</h1>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {hobbyList.map((hobby, index) => {
            
            const isTopThree = index < 3;
            const itemStyle = {
              backgroundColor: isTopThree ? '#4CAF50' : 'transparent',
              color: isTopThree ? 'white' : 'black',
              padding: '10px',
              margin: '5px 0',
              borderRadius: '5px',
              border: '1px solid #ddd'
            };

            return (
              <li key={index} style={itemStyle}>
                {hobby} {isTopThree && " ⭐"}
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
}

export default Hobbies;