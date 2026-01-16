import React, { Component } from 'react';

export class Spinner extends Component {
  render(): React.ReactNode {
    return (
      <div className="flex justify-center items-center py-10">
        <div className="w-12 h-12 border-4 border-blue-400 border-dashed rounded-full animate-spin"></div>
      </div>
    );
  }
}
