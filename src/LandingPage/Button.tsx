import React from 'react';
import styled from "styled-components";

function Button({title}: {title: string}) {
  return (
    <LandingPageButton type='button'>
      {title}
    </LandingPageButton>
  )
}

export default Button

const LandingPageButton = styled.button`
    padding: 8px 24px;
    background-color: #0000cd;
    color: #fff;
    border: solid;
    border-radius: 5px;
    cursor: pointer;
    transition: all 0.3s ease;
    &:hover {
        background-color: #ededf3;
        color: #000;
    }
`;