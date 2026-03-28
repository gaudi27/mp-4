import styled from "styled-components";
import {Card} from "@/app/interfaces/card";

const CardWrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 16px;
    border: 1px solid black;
    margin: 16px;
    width: 200px;
    border-radius: 10px;
`;

export default function CardDisplay(props: Card) {
    return (
        <CardWrapper>
            <img src={props.images.small} alt={props.name} />
            <h2>{props.name}</h2>
        </CardWrapper>
    );
}