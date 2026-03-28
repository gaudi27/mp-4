"use client";
import {useParams} from "next/navigation";
import useSWR from "swr";
import CardDisplay from "../components/CardDisplay";
import styled from "styled-components";
import {Card} from "@/app/interfaces/card";

const PageWrapper = styled.main`
    width: 80vw;
    margin: auto;
`;

const Title = styled.h1`
    text-align: center;
    color: #e3350d;
`;

const CardGrid = styled.div`
    display: flex;
    flex-flow: row wrap;
    justify-content: center;
`;

export default function CardPage() {
    const params = useParams();

    const {data, error} = useSWR(
        `/api/getCardData?name=${params.name}`,
        (url) =>
            fetch(url)
                .then((res) => res.json())
    );

    if (error) return <div>Failed to load</div>;
    if (!data) return <div>Loading...</div>;

    const cards = data?.data || [];

    return (
        <PageWrapper>
            <Title>{params.name}</Title>
            <CardGrid>
                {cards.map((card: Card) => (
                    <CardDisplay
                        key={card.id}
                        id={card.id}
                        name={card.name}
                        images={card.images}
                    />
                ))}
            </CardGrid>
        </PageWrapper>
    );
}