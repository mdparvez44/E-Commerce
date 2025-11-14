import { Button, Flex, HStack, Text} from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'
import { Container } from '@chakra-ui/react';
import { PlusSquareIcon } from '@chakra-ui/icons';

function Navbar() {
  return (
    <Container maxW={"1140px"} px={4}>
        <Flex
         h={16}
         alignItems={"center"}
         justifyContent={"space-between"}
         flexDir={{
            base: "column",
            sm: "row"
         }}
        >
            <Text
             fontSize = {{base: "22", sm: "28"}}
             fontWeoght={"bold"}
             textTransformer={"uppercase"}
             textAlign={"center"}
             bgGradient={"linear(to-r, cyan.400, blue.500)"}
             bgClip={"text"}
            >
                <Link to={"/"}>Product Store 🛒</Link>
            </Text>

            <HStack spacing={2} alignItems={"center"}>
                <Link to={"/create"}>
                <Button>
                    <PlusSquareIcon fontSize={20} />
                </Button>
                </Link>

            </HStack>
        </Flex>

    </Container>
  )
}

export default Navbar;