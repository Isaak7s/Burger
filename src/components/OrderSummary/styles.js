import styled from 'styled-components';

export const Container = styled.main`
  width: 100%;
  max-width: 400px;
  background-color: rgb(255, 255, 255);
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

export const Title = styled.h1`
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin-bottom: 20px;
  text-align: center;
`;

export const ItemsList = styled.div`
  margin-bottom: 20px;
`;

export const Item = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #eee;
  font-size: 14px;
`;

export const Total = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  font-size: 16px;
  font-weight: 500;
  color: #d32f2f;
  border-top: 2px solid #d32f2f;
  margin-top: 16px;
`;
