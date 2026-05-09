import {
  Avatar,
  AvatarFallbackText,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge, BadgeText } from "@/components/ui/badge";
import { Button, ButtonSpinner, ButtonText } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { HStack } from "@/components/ui/hstack";
import { Input, InputField } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import React from "react";
import { ScrollView, View } from "react-native";

export default function Home() {
  return (
    <View style={{ flex: 1, backgroundColor: "#f9fafb" }}>
      <ScrollView style={{ flex: 1 }}>
        <VStack space="2xl" className="p-6" style={{ paddingBottom: 60 }}>
          {/* Header Section */}
          <VStack space="xs">
            <Heading size="3xl" className="text-primary-600">
              Gluestack UI
            </Heading>
            <Text size="lg" className="text-typography-500">
              Mini documentation for components.
            </Text>
          </VStack>

          {/* Buttons Section */}
          <Card className="p-5 bg-white rounded-xl shadow-sm border border-outline-100">
            <Heading size="md" className="mb-4">
              Buttons
            </Heading>
            <HStack space="md" className="flex-wrap gap-y-4">
              <Button size="md" variant="solid" action="primary">
                <ButtonText>Primary</ButtonText>
              </Button>
              <Button size="md" variant="outline" action="secondary">
                <ButtonText>Outline</ButtonText>
              </Button>
              <Button size="md" variant="solid" action="positive">
                <ButtonText>Positive</ButtonText>
              </Button>
              <Button size="md" variant="solid" action="negative">
                <ButtonText>Negative</ButtonText>
              </Button>
              <Button size="md" action="primary" isDisabled>
                <ButtonText>Disabled</ButtonText>
              </Button>
              <Button size="md" action="primary">
                <ButtonSpinner color="white" />
                <ButtonText className="ml-2">Loading</ButtonText>
              </Button>
            </HStack>
          </Card>

          {/* Inputs Section */}
          <Card className="p-5 bg-white rounded-xl shadow-sm border border-outline-100">
            <Heading size="md" className="mb-4">
              Inputs
            </Heading>
            <VStack space="lg">
              <VStack space="xs">
                <Text size="sm" className="font-medium text-typography-700">
                  Outline
                </Text>
                <Input variant="outline" size="md">
                  <InputField placeholder="Enter your name..." />
                </Input>
              </VStack>
              <VStack space="xs">
                <Text size="sm" className="font-medium text-typography-700">
                  Rounded
                </Text>
                <Input variant="rounded" size="md">
                  <InputField placeholder="Search anything..." />
                </Input>
              </VStack>
              <VStack space="xs">
                <Text size="sm" className="font-medium text-typography-700">
                  Underlined
                </Text>
                <Input variant="underlined" size="md">
                  <InputField placeholder="Email address" />
                </Input>
              </VStack>
            </VStack>
          </Card>

          {/* Avatars Section */}
          <Card className="p-5 bg-white rounded-xl shadow-sm border border-outline-100">
            <Heading size="md" className="mb-4">
              Avatars
            </Heading>
            <HStack space="xl" className="items-center">
              <Avatar size="sm">
                <AvatarFallbackText>SM</AvatarFallbackText>
              </Avatar>
              <Avatar size="md">
                <AvatarFallbackText>MD</AvatarFallbackText>
              </Avatar>
              <Avatar size="lg">
                <AvatarImage
                  source={{
                    uri: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80",
                  }}
                />
              </Avatar>
              <Avatar size="xl">
                <AvatarImage
                  source={{
                    uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
                  }}
                />
              </Avatar>
            </HStack>
          </Card>

          {/* Badges Section */}
          <Card className="p-5 bg-white rounded-xl shadow-sm border border-outline-100">
            <Heading size="md" className="mb-4">
              Badges
            </Heading>
            <HStack space="md" className="flex-wrap gap-y-2 gap-x-2">
              <Badge size="md" variant="solid" action="info">
                <BadgeText>Info Badge</BadgeText>
              </Badge>
              <Badge size="md" variant="solid" action="success">
                <BadgeText>Success</BadgeText>
              </Badge>
              <Badge size="md" variant="solid" action="warning">
                <BadgeText>Warning</BadgeText>
              </Badge>
              <Badge size="md" variant="solid" action="error">
                <BadgeText>Error Badge</BadgeText>
              </Badge>
              <Badge size="md" variant="outline" action="info">
                <BadgeText>Outline Info</BadgeText>
              </Badge>
            </HStack>
          </Card>

          {/* Spinners Section */}
          <Card className="p-5 bg-white rounded-xl shadow-sm border border-outline-100">
            <Heading size="md" className="mb-4">
              Loading Spinners
            </Heading>
            <HStack space="xl" className="items-center">
              <Spinner size="small" />
              <Spinner size="large" />
              <Spinner size="large" className="text-primary-500" />
            </HStack>
          </Card>
        </VStack>
      </ScrollView>
    </View>
  );
}
