import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { LeaderNode } from '../types';

interface LeaderLadderProps {
  data: LeaderNode;
}

const LeaderLadderD3: React.FC<LeaderLadderProps> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 800;
    const height = 400;
    
    // Clear previous render
    d3.select(svgRef.current).selectAll("*").remove();

    const svg = d3.select(svgRef.current)
      .attr("width", "100%")
      .attr("height", "100%")
      .attr("viewBox", `0 0 ${width} ${height}`)
      .append("g")
      .attr("transform", "translate(40,0)");

    const root = d3.hierarchy<LeaderNode>(data);
    const treeLayout = d3.tree<LeaderNode>().size([height - 100, width - 200]);
    treeLayout(root);

    // Cast to HierarchyPointNode to allow access to x/y coordinates added by treeLayout
    const pointRoot = root as d3.HierarchyPointNode<LeaderNode>;

    // Links
    svg.selectAll('.link')
      .data(pointRoot.links())
      .enter()
      .append('path')
      .attr('class', 'link')
      .attr('fill', 'none')
      .attr('stroke', '#2D3B2D') // Forest Green
      .attr('stroke-opacity', 0.3)
      .attr('stroke-width', 2)
      .attr('d', d3.linkHorizontal<d3.HierarchyPointLink<LeaderNode>, d3.HierarchyPointNode<LeaderNode>>()
        .x(d => d.y)
        .y(d => d.x)
      );

    // Nodes
    const node = svg.selectAll('.node')
      .data(pointRoot.descendants())
      .enter()
      .append('g')
      .attr('class', 'node')
      .attr('transform', d => `translate(${d.y},${d.x})`);

    // Node Circles
    node.append('circle')
      .attr('r', 8)
      .attr('fill', d => d.children ? '#2D3B2D' : '#A65236') // Forest Green for parents, Rust for leaves
      .attr('stroke', '#E7E1D3') // Sand
      .attr('stroke-width', 2);

    // Labels
    node.append('text')
      .attr('dy', -15)
      .attr('x', 0)
      .style('text-anchor', 'middle')
      .style('font-size', '14px')
      .style('font-family', 'Oswald')
      .style('font-weight', '500')
      .style('fill', '#2B2B2B')
      .text(d => d.data.name);

    // Roles (Subtext)
    node.append('text')
      .attr('dy', 25)
      .attr('x', 0)
      .style('text-anchor', 'middle')
      .style('font-size', '11px')
      .style('font-family', 'Inter')
      .style('fill', '#5e5e5e')
      .text(d => d.data.role);

  }, [data]);

  return (
    <div className="w-full overflow-x-auto border border-[#2D3B2D]/10 rounded-lg bg-white p-4">
      <svg ref={svgRef} className="w-full min-w-[600px] h-[400px]"></svg>
    </div>
  );
};

export default LeaderLadderD3;