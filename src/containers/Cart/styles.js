import styled from 'styled-components';

export const ContainerHeader = styled.nav`
  display: flex;
  flex-direction: column;

  min-height: 100vh;
  min-width: 100%;
`;

export const NavContent = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;

  background-color: rgb(236, 226, 199);
  img {
    height: 165px;
    min-width: 10%;
  }
`;

export const CheckoutContent = styled.main`
  display: flex;
  align-items: center;
  justify-content: center;

  position: relative;

  min-width: 100%;

  color: rgb(97, 161, 32);

  :after {
    content: '';
    width: 100px;
    height: 3px;
    bottom: -0px;
    left: 50%;
    transform: translateX(-50%);
    position: absolute;
    background-color: rgb(26, 26, 26);
  }
`;

export const ContentItens = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  background-color: rgb(115, 104, 104);
`;
