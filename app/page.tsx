"use client";
import styled from "styled-components";
import {useState} from "react";
import Link from "next/link";

const StyledDiv = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
`;
const PageWrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background-color: #f5f5f5;
`;

const Title = styled.h1`
    color: #e3350d;
    font-size: 48px;
    margin-bottom: 8px;
`;

const Subtitle = styled.p`
    color: #666;
    font-size: 18px;
    margin-bottom: 32px;
`;

const SearchWrapper = styled.div`
    display: flex;
    gap: 12px;
`;

const SearchInput = styled.input`
    padding: 12px 16px;
    font-size: 16px;
    border: 2px solid #e3350d;
    border-radius: 8px;
    width: 280px;
`;

const SearchButton = styled.button`
    padding: 12px 24px;
    font-size: 16px;
    background-color: #e3350d;
    color: white;
    border-radius: 8px;
`;

export default function Home() {
    const [name, setName] = useState("");

    return (
        <PageWrapper>
            <Title>Pokémon Card Explorer</Title>
            <Subtitle>Enter a Pokémon name to search for cards</Subtitle>
            <SearchWrapper>
                <SearchInput
                    type="text"
                    value={name}
                    placeholder="e.g. Pikachu"
                    onChange={(e) => setName(e.target.value)}
                />
                <Link href={`/${name}`}>
                    <SearchButton>Search</SearchButton>
                </Link>
            </SearchWrapper>
        </PageWrapper>
    );
}