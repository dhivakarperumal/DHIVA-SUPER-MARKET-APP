import appColors from '../../theme/colors.json';
import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught error:', error);
    console.error('Error Info:', errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={{ flex: 1, backgroundColor: appColors.white, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 }}>
          <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
            <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16, textAlign: 'center', color: appColors.textGrayBlack }}>
              Oops! Something went wrong
            </Text>
            <Text style={{ fontSize: 14, marginBottom: 20, textAlign: 'center', color: appColors.textGray }}>
              We encountered an error while rendering the app. Please try restarting the application.
            </Text>
            {this.state.error && (
              <View style={{ backgroundColor: appColors.graySurfaceLight, padding: 12, borderRadius: 8, marginBottom: 20 }}>
                <Text style={{ fontSize: 12, fontFamily: 'monospace', color: appColors.dangerStrong }}>
                  {this.state.error.toString()}
                </Text>
              </View>
            )}
            <TouchableOpacity
              onPress={() => this.setState({ hasError: false, error: null })}
              style={{ backgroundColor: appColors.primary, paddingVertical: 12, borderRadius: 8 }}
            >
              <Text style={{ color: appColors.white, fontWeight: 'bold', textAlign: 'center' }}>
                Try Again
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      );
    }

    return this.props.children;
  }
}
